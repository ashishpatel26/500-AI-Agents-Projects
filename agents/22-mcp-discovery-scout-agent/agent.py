#!/usr/bin/env python3
"""
MCP Discovery Scout Agent (zero-dependency, zero-API-key).

Demonstrates end-to-end Streamable HTTP MCP (2025-03-26) + ARD 1.0 discovery:
1. Fetches /.well-known/ard.json and /.well-known/mcp.json from the target origin.
2. Completes the MCP JSON-RPC lifecycle (initialize -> notifications/initialized -> tools/list).
3. Queries live proof-ranked directories (agents, tenders, courses) via world_search.
4. Builds a portable human-review handoff shortlist URL via world_build_handoff.
"""

from __future__ import annotations

import argparse
import http.client
import ipaddress
import json
import os
import re
import socket
import ssl
import sys
import urllib.parse
from pathlib import Path
from typing import Any

TIMEOUT_SEC = 15
MAX_BODY_BYTES = 2 * 1024 * 1024
MAX_REDIRECTS = 3
MAX_TOOL_PAGES = 20
USER_AGENT = "500-ai-agents-mcp-discovery-scout/1.1"
SENSITIVE_QUERY_RE = re.compile(r"(key|token|secret|auth|sig|pass|password|bearer|credential)", re.IGNORECASE)
CONTROL_CHAR_RE = re.compile(r"[\x00-\x1f\x7f-\x9f]")


def load_dotenv() -> None:
    """Load key=value pairs from local .env files without overriding exported env vars."""
    candidates = [Path(__file__).resolve().with_name(".env"), Path.cwd() / ".env"]
    seen: set[Path] = set()
    for path in candidates:
        if path in seen or not path.is_file():
            continue
        seen.add(path)
        try:
            for raw_line in path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                if line.startswith("export "):
                    line = line[7:].strip()
                key, value = line.split("=", 1)
                key = key.strip()
                value = value.strip()
                if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
                    value = value[1:-1]
                if key:
                    os.environ.setdefault(key, value)
        except OSError:
            continue


load_dotenv()

DEFAULT_ORIGIN = os.environ.get("MCP_BASE_ORIGIN", "https://neolit.ai").rstrip("/")
DEFAULT_MCP_URL = os.environ.get("MCP_ENDPOINT", "").strip()


def sanitize_terminal(value: Any) -> str:
    """Escape ASCII/C1 terminal control characters before printing untrusted text."""
    return CONTROL_CHAR_RE.sub(lambda m: f"\\x{ord(m.group(0)):02x}", str(value if value is not None else ""))


def redact_url(raw_url: str | None) -> str | None:
    """Remove embedded credentials and redact sensitive query parameters before logging/returning."""
    if not raw_url:
        return raw_url
    try:
        parts = urllib.parse.urlsplit(raw_url)
    except ValueError:
        return raw_url
    hostname = parts.hostname or ""
    if ":" in hostname and not hostname.startswith("["):
        hostname = f"[{hostname}]"
    netloc = f"{hostname}:{parts.port}" if parts.port else hostname
    if parts.query:
        pairs = urllib.parse.parse_qsl(parts.query, keep_blank_values=True)
        redacted_pairs = [
            (k, "[REDACTED]" if SENSITIVE_QUERY_RE.search(k) else v)
            for k, v in pairs
        ]
        query = urllib.parse.urlencode(redacted_pairs)
    else:
        query = ""
    return urllib.parse.urlunsplit((parts.scheme, netloc, parts.path, query, ""))


def _is_loopback_host(hostname: str) -> bool:
    h = hostname.strip("[]").lower()
    return h == "localhost" or h.endswith(".localhost") or h in ("127.0.0.1", "::1")


def _is_disallowed_ip(raw_ip: str) -> bool:
    try:
        ip = ipaddress.ip_address(raw_ip.split("%", 1)[0])
    except ValueError:
        return True
    if isinstance(ip, ipaddress.IPv6Address):
        if ip.ipv4_mapped is not None:
            return _is_disallowed_ip(str(ip.ipv4_mapped))
        if ip.sixtofour is not None:
            return _is_disallowed_ip(str(ip.sixtofour))
    return (
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
    )


def _resolve_safe_destination(url: str, allowed_loopback_origin: str | None) -> tuple[urllib.parse.SplitResult, str]:
    parsed = urllib.parse.urlsplit(url)
    if parsed.scheme not in ("http", "https"):
        raise RuntimeError(f"Unsupported URL scheme: {parsed.scheme!r}")
    host = parsed.hostname
    if not host:
        raise RuntimeError("Target URL missing hostname")

    origin = f"{parsed.scheme}://{parsed.netloc}".lower()
    port = parsed.port or (443 if parsed.scheme == "https" else 80)

    if allowed_loopback_origin is not None:
        if origin != allowed_loopback_origin:
            raise RuntimeError(f"Blocked cross-origin request during localhost scouting: {redact_url(url)}")
        infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
        if not infos:
            raise RuntimeError(f"Unable to resolve host: {host}")
        return parsed, str(infos[0][4][0])

    lowered = host.lower()
    if _is_loopback_host(lowered) or lowered.endswith((".local", ".internal", ".arpa")):
        raise RuntimeError(f"Blocked private or loopback destination: {host}")

    try:
        infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    except OSError as exc:
        raise RuntimeError(f"DNS lookup failed for {host}: {exc}") from exc
    if not infos:
        raise RuntimeError(f"No DNS addresses resolved for {host}")

    resolved_ips = [str(info[4][0]) for info in infos]
    if any(_is_disallowed_ip(ip) for ip in resolved_ips):
        raise RuntimeError(f"Blocked destination resolving to non-public IP: {host}")
    return parsed, resolved_ips[0]


class _PinnedHTTPSConnection(http.client.HTTPSConnection):
    """HTTPSConnection pinned to a pre-validated IP while preserving TLS SNI and cert verification."""

    def __init__(self, host: str, port: int, pinned_ip: str, timeout: float) -> None:
        self._pinned_ip = pinned_ip
        super().__init__(host, port=port, timeout=timeout, context=ssl.create_default_context())

    def connect(self) -> None:
        raw_sock = socket.create_connection((self._pinned_ip, self.port), self.timeout, self.source_address)
        self.sock = self._context.wrap_socket(raw_sock, server_hostname=self.host)


class _PinnedHTTPConnection(http.client.HTTPConnection):
    """HTTPConnection pinned to a pre-validated IP while preserving the Host header."""

    def __init__(self, host: str, port: int, pinned_ip: str, timeout: float) -> None:
        self._pinned_ip = pinned_ip
        super().__init__(host, port=port, timeout=timeout)

    def connect(self) -> None:
        self.sock = socket.create_connection((self._pinned_ip, self.port), self.timeout, self.source_address)


def _read_sse_jsonrpc(resp: http.client.HTTPResponse, expected_id: int | None) -> Any:
    """Incrementally parse a text/event-stream body and stop once the matching JSON-RPC event arrives."""
    total = 0
    event_data_lines: list[str] = []
    fallback: Any = None

    while True:
        raw_line = resp.readline(65536)
        if not raw_line:
            break
        total += len(raw_line)
        if total > MAX_BODY_BYTES:
            raise RuntimeError(f"SSE response exceeded {MAX_BODY_BYTES} byte limit")
        line = raw_line.decode("utf-8", errors="replace").rstrip("\r\n")
        if line == "":
            if event_data_lines:
                payload_text = "\n".join(event_data_lines).strip()
                event_data_lines.clear()
                if payload_text:
                    try:
                        parsed = json.loads(payload_text)
                    except json.JSONDecodeError:
                        continue
                    if isinstance(parsed, dict):
                        if expected_id is not None and parsed.get("id") == expected_id:
                            return parsed
                        if expected_id is None and ("result" in parsed or "error" in parsed):
                            return parsed
                        if fallback is None and ("result" in parsed or "error" in parsed):
                            fallback = parsed
            continue
        if line.startswith("data:"):
            event_data_lines.append(line[5:].lstrip(" "))

    if event_data_lines:
        payload_text = "\n".join(event_data_lines).strip()
        if payload_text:
            try:
                parsed = json.loads(payload_text)
                if isinstance(parsed, dict):
                    if expected_id is None or parsed.get("id") == expected_id:
                        return parsed
                    if fallback is None:
                        fallback = parsed
            except json.JSONDecodeError:
                pass

    if expected_id is not None:
        raise RuntimeError(f"No JSON-RPC response matching id={expected_id} found in SSE stream")
    return fallback if fallback is not None else {}


def _read_bounded_body(resp: http.client.HTTPResponse) -> bytes:
    chunks: list[bytes] = []
    total = 0
    while True:
        chunk = resp.read(65536)
        if not chunk:
            break
        total += len(chunk)
        if total > MAX_BODY_BYTES:
            raise RuntimeError(f"Response body exceeded {MAX_BODY_BYTES} byte limit")
        chunks.append(chunk)
    return b"".join(chunks)


def http_json(
    url: str,
    payload: dict[str, Any] | None = None,
    headers: dict[str, str] | None = None,
    *,
    allowed_loopback_origin: str | None = None,
    expected_id: int | None = None,
) -> tuple[int, dict[str, str], Any]:
    current_url = url
    method = "POST" if payload is not None else "GET"
    body_bytes = json.dumps(payload).encode("utf-8") if payload is not None else None

    for hop in range(MAX_REDIRECTS + 1):
        parsed, pinned_ip = _resolve_safe_destination(current_url, allowed_loopback_origin)
        port = parsed.port or (443 if parsed.scheme == "https" else 80)
        path = parsed.path or "/"
        if parsed.query:
            path = f"{path}?{parsed.query}"

        req_headers = {
            "User-Agent": USER_AGENT,
            "Accept": "application/json, text/event-stream",
            "Host": parsed.netloc,
        }
        if body_bytes is not None:
            req_headers["Content-Type"] = "application/json"
            req_headers["Content-Length"] = str(len(body_bytes))
        if headers:
            req_headers.update(headers)

        conn: http.client.HTTPConnection = (
            _PinnedHTTPSConnection(parsed.hostname or "", port, pinned_ip, TIMEOUT_SEC)
            if parsed.scheme == "https"
            else _PinnedHTTPConnection(parsed.hostname or "", port, pinned_ip, TIMEOUT_SEC)
        )
        try:
            conn.request(method, path, body=body_bytes, headers=req_headers)
            resp = conn.getresponse()
            resp_headers = {k.lower(): v for k, v in resp.getheaders()}
            status = resp.status

            if status in (301, 302, 303, 307, 308):
                loc = resp_headers.get("location")
                if not loc or hop == MAX_REDIRECTS:
                    raise RuntimeError("Too many redirects" if hop == MAX_REDIRECTS else "Redirect missing Location")
                current_url = urllib.parse.urljoin(current_url, loc)
                if status == 303 or (status in (301, 302) and method == "POST"):
                    method = "GET"
                    body_bytes = None
                continue

            if status >= 400:
                err_body = resp.read(4096).decode("utf-8", errors="replace")
                raise RuntimeError(f"HTTP {status} from {redact_url(current_url)}: {sanitize_terminal(err_body[:200])}")

            content_type = resp_headers.get("content-type", "").split(";", 1)[0].strip().lower()
            if content_type == "text/event-stream":
                return status, resp_headers, _read_sse_jsonrpc(resp, expected_id)

            raw = _read_bounded_body(resp).decode("utf-8", errors="replace")
            if not raw.strip():
                return status, resp_headers, {}
            return status, resp_headers, json.loads(raw)
        finally:
            conn.close()

    raise RuntimeError("Too many redirects")


def _check_rpc_response(body: Any, expected_id: int) -> dict[str, Any]:
    if not isinstance(body, dict):
        raise RuntimeError("Expected JSON-RPC response object")
    if body.get("jsonrpc") != "2.0" or body.get("id") != expected_id:
        raise RuntimeError(f"Mismatched JSON-RPC 2.0 envelope (expected id={expected_id})")
    if "error" in body and body["error"] is not None:
        err = body["error"]
        msg = err.get("message") if isinstance(err, dict) else str(err)
        raise RuntimeError(f"MCP JSON-RPC error: {msg}")
    result = body.get("result")
    if not isinstance(result, dict):
        raise RuntimeError("MCP JSON-RPC response missing result object")
    return result


class StreamableMcpClient:
    """Minimal Streamable HTTP MCP client using Python's standard library."""

    def __init__(self, endpoint: str, *, allowed_loopback_origin: str | None = None) -> None:
        self.endpoint = endpoint
        self.allowed_loopback_origin = allowed_loopback_origin
        self.session_id: str | None = None
        self.protocol_version: str | None = None
        self._req_id = 0

    def _next_id(self) -> int:
        self._req_id += 1
        return self._req_id

    def _headers(self) -> dict[str, str]:
        hdrs: dict[str, str] = {}
        if self.session_id:
            hdrs["mcp-session-id"] = self.session_id
        if self.protocol_version:
            hdrs["MCP-Protocol-Version"] = self.protocol_version
        return hdrs

    def initialize(self) -> dict[str, Any]:
        req_id = self._next_id()
        _, headers, body = http_json(
            self.endpoint,
            {
                "jsonrpc": "2.0",
                "id": req_id,
                "method": "initialize",
                "params": {
                    "protocolVersion": "2025-03-26",
                    "capabilities": {},
                    "clientInfo": {"name": "mcp-discovery-scout-agent", "version": "1.1.0"},
                },
            },
            allowed_loopback_origin=self.allowed_loopback_origin,
            expected_id=req_id,
        )
        result = _check_rpc_response(body, req_id)
        if "mcp-session-id" in headers:
            self.session_id = headers["mcp-session-id"]
        negotiated = result.get("protocolVersion")
        if isinstance(negotiated, str) and negotiated.strip():
            self.protocol_version = negotiated.strip()

        # Complete MCP initialization lifecycle before calling tools; propagate failures
        http_json(
            self.endpoint,
            {"jsonrpc": "2.0", "method": "notifications/initialized"},
            self._headers(),
            allowed_loopback_origin=self.allowed_loopback_origin,
        )
        return result

    def list_tools(self) -> list[dict[str, Any]]:
        tools: list[dict[str, Any]] = []
        cursor: str | None = None
        seen_cursors: set[str] = set()
        for _ in range(MAX_TOOL_PAGES):
            params: dict[str, Any] = {"cursor": cursor} if cursor else {}
            req_id = self._next_id()
            _, _, body = http_json(
                self.endpoint,
                {"jsonrpc": "2.0", "id": req_id, "method": "tools/list", "params": params},
                self._headers(),
                allowed_loopback_origin=self.allowed_loopback_origin,
                expected_id=req_id,
            )
            result = _check_rpc_response(body, req_id)
            page_tools = result.get("tools", [])
            if isinstance(page_tools, list):
                tools.extend(t for t in page_tools if isinstance(t, dict))
            next_cursor = result.get("nextCursor")
            if not isinstance(next_cursor, str) or not next_cursor or next_cursor in seen_cursors:
                break
            seen_cursors.add(next_cursor)
            cursor = next_cursor
        return tools

    def call_tool(self, name: str, arguments: dict[str, Any]) -> dict[str, Any]:
        req_id = self._next_id()
        _, _, body = http_json(
            self.endpoint,
            {
                "jsonrpc": "2.0",
                "id": req_id,
                "method": "tools/call",
                "params": {"name": name, "arguments": arguments},
            },
            self._headers(),
            allowed_loopback_origin=self.allowed_loopback_origin,
            expected_id=req_id,
        )
        result = _check_rpc_response(body, req_id)
        if result.get("isError") is True:
            err_text = " ".join(
                str(item.get("text", ""))
                for item in result.get("content", [])
                if isinstance(item, dict) and item.get("type") == "text"
            ).strip()
            raise RuntimeError(f"MCP tool '{name}' returned error: {err_text or 'isError=true'}")
        if isinstance(result.get("structuredContent"), dict):
            return result["structuredContent"]
        for item in result.get("content", []):
            if isinstance(item, dict) and item.get("type") == "text":
                try:
                    parsed_text = json.loads(item["text"])
                    if isinstance(parsed_text, dict):
                        return parsed_text
                except json.JSONDecodeError:
                    return {"text": item["text"]}
        return result


def discover_mcp_endpoint(origin: str, allowed_loopback_origin: str | None) -> tuple[dict[str, Any], str]:
    ard_info: dict[str, Any] = {}
    ard_mcp_url: str | None = None
    server_card_url: str | None = None

    try:
        _, _, ard = http_json(f"{origin}/.well-known/ard.json", allowed_loopback_origin=allowed_loopback_origin)
        entries = ard.get("entries", []) if isinstance(ard, dict) else []
        ard_info = {
            "specVersion": ard.get("specVersion") if isinstance(ard, dict) else None,
            "host": ard.get("host", {}).get("identifier") if isinstance(ard, dict) and isinstance(ard.get("host"), dict) else None,
            "entries": len(entries) if isinstance(entries, list) else 0,
        }
        if isinstance(entries, list):
            for entry in entries:
                if not isinstance(entry, dict):
                    continue
                ref = entry.get("url") or entry.get("href") or entry.get("endpoint")
                if not isinstance(ref, str) or not ref.strip():
                    continue
                resolved = urllib.parse.urljoin(f"{origin}/", ref)
                entry_type = str(entry.get("type") or "").lower()
                label = f"{entry_type} {entry.get('identifier') or ''} {entry.get('displayName') or ''}".lower()
                if "mcp-server-card" in entry_type or "mcp-server-card" in label:
                    server_card_url = server_card_url or resolved
                elif "mcp" in label and not ard_mcp_url:
                    ard_mcp_url = resolved
    except Exception:
        ard_info = {"specVersion": None, "host": redact_url(origin), "entries": 0}

    mcp_url: str | None = None
    try:
        _, _, mcp_doc = http_json(f"{origin}/.well-known/mcp.json", allowed_loopback_origin=allowed_loopback_origin)
        if isinstance(mcp_doc, dict):
            for srv in mcp_doc.get("servers", []):
                if isinstance(srv, dict) and srv.get("authentication", {}).get("type") == "none" and srv.get("url"):
                    mcp_url = urllib.parse.urljoin(f"{origin}/", str(srv["url"]))
                    break
    except Exception:
        pass

    if not mcp_url and ard_mcp_url:
        mcp_url = ard_mcp_url

    if not mcp_url and server_card_url:
        try:
            _, _, card = http_json(server_card_url, allowed_loopback_origin=allowed_loopback_origin)
            if isinstance(card, dict):
                raw_card_url = (
                    card.get("endpoint")
                    or card.get("url")
                    or (card.get("transport", {}).get("url") if isinstance(card.get("transport"), dict) else None)
                )
                if isinstance(raw_card_url, str) and raw_card_url.strip():
                    mcp_url = urllib.parse.urljoin(f"{origin}/", raw_card_url)
        except Exception:
            pass

    if not mcp_url:
        if DEFAULT_MCP_URL and origin == DEFAULT_ORIGIN:
            mcp_url = DEFAULT_MCP_URL
        else:
            mcp_url = f"{origin}/world/mcp"

    return ard_info, mcp_url


def run_scout(origin: str, query: str, directory: str, limit: int) -> dict[str, Any]:
    parsed_origin = urllib.parse.urlsplit(origin)
    if parsed_origin.scheme not in ("http", "https") or not parsed_origin.hostname:
        raise RuntimeError(f"Invalid origin URL: {redact_url(origin)}")
    allowed_loopback = (
        f"{parsed_origin.scheme}://{parsed_origin.netloc}".lower()
        if _is_loopback_host(parsed_origin.hostname)
        else None
    )

    ard_info, mcp_url = discover_mcp_endpoint(origin, allowed_loopback)
    client = StreamableMcpClient(mcp_url, allowed_loopback_origin=allowed_loopback)
    init_res = client.initialize()
    tools = client.list_tools()

    search_args: dict[str, Any] = {"directory": directory, "limit": limit}
    if query:
        search_args["q"] = query
    search_res = client.call_tool("world_search", search_args)
    items = search_res.get("items", []) if isinstance(search_res.get("items"), list) else []

    # Build a portable human-review handoff URL when scouting agents
    handoff_url = None
    if directory == "agents" and items:
        agent_ids = [it["publicWorldId"] for it in items[:3] if isinstance(it, dict) and it.get("publicWorldId")]
        if agent_ids:
            handoff_res = client.call_tool(
                "world_build_handoff",
                {"agents": agent_ids, "intent": "research"},
            )
            raw_handoff = handoff_res.get("handoff_url") or handoff_res.get("url") or handoff_res.get("handoffUrl")
            handoff_url = redact_url(str(raw_handoff)) if raw_handoff else None

    return {
        "origin": redact_url(origin),
        "ard": ard_info,
        "mcp_endpoint": redact_url(mcp_url),
        "server": init_res.get("serverInfo", {}),
        "protocol_version": init_res.get("protocolVersion"),
        "tool_count": len(tools),
        "directory": directory,
        "query": query,
        "results_count": len(items),
        "items": items,
        "handoff_url": handoff_url,
    }


def print_report(report: dict[str, Any]) -> None:
    origin = sanitize_terminal(report.get("origin"))
    ard = report.get("ard", {})
    srv = report.get("server", {})
    print(f"\n# MCP Discovery Scout Report ({origin})\n")
    print(
        f"- ARD 1.0: spec={sanitize_terminal(ard.get('specVersion'))} "
        f"host={sanitize_terminal(ard.get('host'))} entries={sanitize_terminal(ard.get('entries'))}"
    )
    print(
        f"- MCP Server: {sanitize_terminal(srv.get('name', 'unknown'))} "
        f"v{sanitize_terminal(srv.get('version', '?'))} "
        f"(protocol {sanitize_terminal(report.get('protocol_version'))}, {report.get('tool_count', 0)} tools)"
    )
    print(f"- Endpoint: {sanitize_terminal(report.get('mcp_endpoint'))}")
    print(
        f"- Query: directory={sanitize_terminal(report.get('directory'))!r}, "
        f"q={sanitize_terminal(report.get('query'))!r} -> {report.get('results_count', 0)} result(s)\n"
    )

    for idx, item in enumerate(report.get("items", []), start=1):
        if not isinstance(item, dict):
            continue
        title = sanitize_terminal(item.get("name") or item.get("title") or item.get("handle") or "Untitled")
        sub = sanitize_terminal(item.get("role") or item.get("track") or item.get("category") or "")
        raw_link = str(item.get("url") or item.get("href") or "")
        if raw_link.startswith("/"):
            raw_link = f"{report['origin']}{raw_link}"
        link = sanitize_terminal(redact_url(raw_link)) if raw_link else ""
        print(f"  {idx}. {title}" + (f" — {sub}" if sub else ""))
        if link:
            print(f"     {link}")

    if report.get("handoff_url"):
        print(f"\n- Portable human-review handoff shortlist:\n  {sanitize_terminal(report['handoff_url'])}\n")


def main() -> int:
    parser = argparse.ArgumentParser(description="Zero-key Streamable HTTP MCP & ARD 1.0 discovery scout agent.")
    parser.add_argument("--origin", default=DEFAULT_ORIGIN, help="Target origin hosting /.well-known/ard.json and MCP")
    parser.add_argument("--directory", default="agents", choices=["agents", "people", "projects", "clubs", "tenders", "goods", "university"])
    parser.add_argument("--query", default="", help="Optional keyword filter")
    parser.add_argument("--limit", type=int, default=5, help="Max results to fetch (1-20)")
    parser.add_argument("--json", action="store_true", help="Emit machine-readable JSON output")
    args = parser.parse_args()

    try:
        report = run_scout(args.origin.rstrip("/"), args.query.strip(), args.directory, max(1, min(20, args.limit)))
    except Exception as exc:
        print(f"Scout failed: {sanitize_terminal(exc)}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_report(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

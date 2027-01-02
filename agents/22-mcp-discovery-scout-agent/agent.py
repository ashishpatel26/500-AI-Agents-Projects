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
import json
import os
import sys
import urllib.error
import urllib.request
from typing import Any

DEFAULT_ORIGIN = os.environ.get("MCP_BASE_ORIGIN", "https://neolit.ai").rstrip("/")
DEFAULT_MCP_URL = os.environ.get("MCP_ENDPOINT", f"{DEFAULT_ORIGIN}/world/mcp")
TIMEOUT_SEC = 15
USER_AGENT = "500-ai-agents-mcp-discovery-scout/1.0"


def http_json(url: str, payload: dict[str, Any] | None = None, headers: dict[str, str] | None = None) -> tuple[int, dict[str, str], Any]:
    req_headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/json, text/event-stream",
    }
    data = None
    method = "GET"
    if payload is not None:
        method = "POST"
        data = json.dumps(payload).encode("utf-8")
        req_headers["Content-Type"] = "application/json"
    if headers:
        req_headers.update(headers)

    req = urllib.request.Request(url, data=data, headers=req_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SEC) as resp:
            raw = resp.read(2 * 1024 * 1024).decode("utf-8", errors="replace")
            resp_headers = {k.lower(): v for k, v in resp.headers.items()}
            if not raw.strip():
                return resp.status, resp_headers, {}
            return resp.status, resp_headers, json.loads(raw)
    except urllib.error.HTTPError as exc:
        body = exc.read(4096).decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} from {url}: {body[:200]}") from exc


class StreamableMcpClient:
    """Minimal Streamable HTTP MCP client using Python's standard library."""

    def __init__(self, endpoint: str) -> None:
        self.endpoint = endpoint
        self.session_id: str | None = None
        self._req_id = 0

    def _next_id(self) -> int:
        self._req_id += 1
        return self._req_id

    def _headers(self) -> dict[str, str]:
        return {"mcp-session-id": self.session_id} if self.session_id else {}

    def initialize(self) -> dict[str, Any]:
        _, headers, body = http_json(
            self.endpoint,
            {
                "jsonrpc": "2.0",
                "id": self._next_id(),
                "method": "initialize",
                "params": {
                    "protocolVersion": "2025-03-26",
                    "capabilities": {},
                    "clientInfo": {"name": "mcp-discovery-scout-agent", "version": "1.0.0"},
                },
            },
        )
        if "mcp-session-id" in headers:
            self.session_id = headers["mcp-session-id"]
        # Complete MCP initialization lifecycle before calling tools
        try:
            http_json(
                self.endpoint,
                {"jsonrpc": "2.0", "method": "notifications/initialized"},
                self._headers(),
            )
        except RuntimeError:
            pass
        return body.get("result", {})

    def list_tools(self) -> list[dict[str, Any]]:
        _, _, body = http_json(
            self.endpoint,
            {"jsonrpc": "2.0", "id": self._next_id(), "method": "tools/list", "params": {}},
            self._headers(),
        )
        return body.get("result", {}).get("tools", [])

    def call_tool(self, name: str, arguments: dict[str, Any]) -> dict[str, Any]:
        _, _, body = http_json(
            self.endpoint,
            {
                "jsonrpc": "2.0",
                "id": self._next_id(),
                "method": "tools/call",
                "params": {"name": name, "arguments": arguments},
            },
            self._headers(),
        )
        result = body.get("result", {})
        if isinstance(result.get("structuredContent"), dict):
            return result["structuredContent"]
        for item in result.get("content", []):
            if item.get("type") == "text":
                try:
                    return json.loads(item["text"])
                except json.JSONDecodeError:
                    return {"text": item["text"]}
        return result


def discover_mcp_endpoint(origin: str) -> tuple[dict[str, Any], str]:
    ard_info: dict[str, Any] = {}
    try:
        _, _, ard = http_json(f"{origin}/.well-known/ard.json")
        ard_info = {
            "specVersion": ard.get("specVersion"),
            "host": ard.get("host", {}).get("identifier"),
            "entries": len(ard.get("entries", [])),
        }
    except Exception:
        ard_info = {"specVersion": None, "host": origin, "entries": 0}

    mcp_url = DEFAULT_MCP_URL
    try:
        _, _, mcp_doc = http_json(f"{origin}/.well-known/mcp.json")
        for srv in mcp_doc.get("servers", []):
            if srv.get("authentication", {}).get("type") == "none" and srv.get("url"):
                mcp_url = srv["url"]
                break
    except Exception:
        pass
    return ard_info, mcp_url


def run_scout(origin: str, query: str, directory: str, limit: int) -> dict[str, Any]:
    ard_info, mcp_url = discover_mcp_endpoint(origin)
    client = StreamableMcpClient(mcp_url)
    init_res = client.initialize()
    tools = client.list_tools()

    search_args: dict[str, Any] = {"directory": directory, "limit": limit}
    if query:
        search_args["q"] = query
    search_res = client.call_tool("world_search", search_args)
    items = search_res.get("items", [])

    # Build a portable human-review handoff URL when scouting agents
    handoff_url = None
    if directory == "agents" and items:
        agent_ids = [it["publicWorldId"] for it in items[:3] if it.get("publicWorldId")]
        if agent_ids:
            handoff_res = client.call_tool(
                "world_build_handoff",
                {"agents": agent_ids, "intent": "research"},
            )
            handoff_url = handoff_res.get("handoff_url") or handoff_res.get("url") or handoff_res.get("handoffUrl")

    return {
        "origin": origin,
        "ard": ard_info,
        "mcp_endpoint": mcp_url,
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
    print(f"\n# MCP Discovery Scout Report ({report['origin']})\n")
    print(f"- ARD 1.0: spec={report['ard'].get('specVersion')} host={report['ard'].get('host')} entries={report['ard'].get('entries')}")
    srv = report["server"]
    print(f"- MCP Server: {srv.get('name', 'unknown')} v{srv.get('version', '?')} (protocol {report['protocol_version']}, {report['tool_count']} tools)")
    print(f"- Endpoint: {report['mcp_endpoint']}")
    print(f"- Query: directory={report['directory']!r}, q={report['query']!r} -> {report['results_count']} result(s)\n")

    for idx, item in enumerate(report["items"], start=1):
        title = item.get("name") or item.get("title") or item.get("handle") or "Untitled"
        sub = item.get("role") or item.get("track") or item.get("category") or ""
        link = item.get("url") or item.get("href") or ""
        if link.startswith("/"):
            link = f"{report['origin']}{link}"
        print(f"  {idx}. {title}" + (f" — {sub}" if sub else ""))
        if link:
            print(f"     {link}")

    if report.get("handoff_url"):
        print(f"\n- Portable human-review handoff shortlist:\n  {report['handoff_url']}\n")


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
        print(f"Scout failed: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print_report(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

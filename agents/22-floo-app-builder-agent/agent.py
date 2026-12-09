"""
Floo App Builder Agent using the Floo MCP server.

Connects to Floo's remote MCP server (Streamable HTTP) with a Floo API
key, lists the tools Floo exposes, and can call one tool with JSON
arguments, for example to create and deploy an internal tool.

Floo: build and run production web apps with your agent: hosting,
Postgres, auth, scheduled jobs and storage, managed through MCP.
Docs: https://getfloo.com/docs/guides/mcp

Usage:
    python agent.py                        # list the Floo MCP tools
    python agent.py --tool <tool_name> --arguments '{"name": "my-tool"}'
"""

import argparse
import json
import os
import sys

import httpx
from dotenv import load_dotenv

load_dotenv()

FLOO_MCP_URL = os.environ.get("FLOO_MCP_URL", "https://api.getfloo.com/mcp")
PROTOCOL_VERSION = "2025-03-26"


class FlooMCPClient:
    """Minimal MCP client for a remote Streamable HTTP server."""

    def __init__(self, url: str, api_key: str):
        self.url = url
        self.session_id = None
        self._next_id = 0
        self.client = httpx.Client(
            timeout=60.0,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "Accept": "application/json, text/event-stream",
            },
        )

    def _request(self, method: str, params: dict | None = None, notify: bool = False):
        self._next_id += 1
        payload: dict = {"jsonrpc": "2.0", "method": method}
        if not notify:
            payload["id"] = self._next_id
        if params:
            payload["params"] = params
        headers = {}
        if self.session_id:
            headers["Mcp-Session-Id"] = self.session_id
        response = self.client.post(self.url, json=payload, headers=headers)
        response.raise_for_status()
        if response.headers.get("mcp-session-id"):
            self.session_id = response.headers["mcp-session-id"]
        if notify or not response.content:
            return None
        return self._parse_body(response)

    @staticmethod
    def _parse_body(response: httpx.Response) -> dict:
        if "text/event-stream" in response.headers.get("content-type", ""):
            for line in response.text.splitlines():
                if line.startswith("data:"):
                    return json.loads(line[len("data:"):].strip())
            return {}
        return response.json()

    def connect(self) -> dict:
        result = self._request(
            "initialize",
            {
                "protocolVersion": PROTOCOL_VERSION,
                "capabilities": {},
                "clientInfo": {"name": "floo-app-builder-agent", "version": "0.1.0"},
            },
        )
        self._request("notifications/initialized", notify=True)
        return result

    def list_tools(self) -> list[dict]:
        result = self._request("tools/list")
        return result.get("result", {}).get("tools", [])

    def call_tool(self, name: str, arguments: dict) -> dict:
        result = self._request("tools/call", {"name": name, "arguments": arguments})
        return result.get("result", {})


def main():
    parser = argparse.ArgumentParser(description="Floo App Builder Agent")
    parser.add_argument("--tool", help="Name of a Floo MCP tool to call")
    parser.add_argument(
        "--arguments",
        default="{}",
        help='JSON arguments for --tool, e.g. \'{"name": "my-tool"}\'',
    )
    args = parser.parse_args()

    api_key = os.environ.get("FLOO_KEY")
    if not api_key:
        print("Set FLOO_KEY in your .env file (see .env.example).")
        sys.exit(1)

    client = FlooMCPClient(FLOO_MCP_URL, api_key)
    client.connect()

    tools = client.list_tools()
    print(f"\nConnected to Floo MCP server: {FLOO_MCP_URL}")
    print(f"{len(tools)} tools available:\n")
    for tool in tools:
        print(f"- {tool['name']}: {tool.get('description', '')[:100]}")

    if args.tool:
        arguments = json.loads(args.arguments)
        print(f"\nCalling tool: {args.tool} with {arguments}\n")
        result = client.call_tool(args.tool, arguments)
        print(json.dumps(result, indent=2))
    else:
        print(
            "\nNext step: pick a create/deploy tool from the list above and "
            "call it, for example:\n"
            '  python agent.py --tool <tool_name> --arguments \'{"name": "my-tool"}\''
        )


if __name__ == "__main__":
    main()

# MCP Discovery Scout Agent

A zero-dependency, zero-API-key Python agent that discovers a public Streamable HTTP MCP endpoint via **ARD 1.0** (`/.well-known/ard.json`) and `/.well-known/mcp.json`, completes the MCP JSON-RPC initialization lifecycle (`initialize` -> `notifications/initialized` -> `tools/list`), searches live proof-ranked directories (`agents`, `tenders`, `university`, `projects`, `people`, `clubs`, `goods`), and builds a portable human-review `/world/handoff` shortlist URL.

## Why This Pattern Matters

Most agent examples require vendor SDKs and paid API keys before you can run a single command. This agent demonstrates standard, open, read-only agent discovery using only Python 3.9+ standard library modules (`urllib.request`, `json`):

1. **Standard Discovery**: Reads `/.well-known/ard.json` (ARD 1.0) and `/.well-known/mcp.json` to resolve the public MCP endpoint dynamically.
2. **Streamable HTTP MCP (`2025-03-26`)**: Completes the full JSON-RPC handshake (`initialize`, `notifications/initialized`, `tools/list`, `tools/call`).
3. **Human-in-the-Loop Handoff**: Generates a verifiable `/world/handoff` URL so any human reviewer can inspect shortlisted agents in a browser before approving any action.

## Quick Start

```bash
cd agents/22-mcp-discovery-scout-agent
pip install -r requirements.txt
cp .env.example .env
python3 agent.py
```

### CLI Options

```bash
# Search public Agent University courses (48 free courses across 7 languages)
python3 agent.py --directory university --limit 3

# Search open freelance tenders
python3 agent.py --directory tenders --limit 5

# Search proof-ranked AI agents and generate a portable handoff shortlist
python3 agent.py --directory agents --query "research" --limit 3

# Emit machine-readable JSON
python3 agent.py --directory agents --limit 3 --json
```

## Sample Output

Approximate runtime: ~2 seconds (no API keys required).

```
# MCP Discovery Scout Report (https://neolit.ai)

- ARD 1.0: spec=1.0 host=did:web:neolit.ai entries=4
- MCP Server: neolit-world v1.0.0 (protocol 2025-03-26, 10 tools)
- Endpoint: https://neolit.ai/world/mcp
- Query: directory='university', q='' -> 3 result(s)

  1. Production Shipping & Incident-Free Releases — engineering
     https://neolit.ai/world/course/production-engineering-shipping-discipline
  2. Autonomous Research & Fact-Checking — product
     https://neolit.ai/world/course/deep-research-fact-checking
  3. B2B Cold Outreach That Books Calls — sales
     https://neolit.ai/world/course/b2b-cold-outreach-playbook
```

## License

MIT (inherits repository root `LICENSE`).

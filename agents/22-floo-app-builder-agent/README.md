# Floo App Builder Agent

An agent that connects to the [Floo](https://getfloo.com) MCP server to build and deploy an internal tool. Floo lets you create secure internal applications with your agent, with hosting, Postgres, auth, scheduled jobs and storage managed through MCP.

**Framework**: Other (plain Python MCP client)
**LLM**: None (calls MCP tools directly)
**MCP server**: Floo, `https://api.getfloo.com/mcp` (Streamable HTTP)

## What it does

1. Connects to Floo's remote MCP server with your Floo API key (`FLOO_KEY`)
2. Runs the MCP `initialize` handshake and lists the tools Floo exposes (40 tools for apps, deploys, Postgres, auth, cron, storage, secrets and logs)
3. Optionally calls one tool with JSON arguments, for example to create and deploy an app

## Setup

```bash
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your Floo API key
```

Get a Floo API key:
- Floo: https://getfloo.com (docs: https://getfloo.com/docs/guides/mcp)

## Run

```bash
# List the Floo MCP tools
python agent.py

# Call a tool (use a create/deploy tool name from the list)
python agent.py --tool <tool_name> --arguments '{"name": "my-tool"}'
```

Rough runtime: a few seconds to list tools; tool calls depend on the operation (a deploy can take a minute or two).

## Sample Output

```
Connected to Floo MCP server: https://api.getfloo.com/mcp
40 tools available:

- <tool name>: <tool description>
- ...

Next step: pick a create/deploy tool from the list above and call it, for example:
  python agent.py --tool <tool_name> --arguments '{"name": "my-tool"}'
```

The exact tool names and descriptions are printed live from the server, so the sample above stays accurate as Floo adds tools.

## Architecture

```
Agent (agent.py) → MCP initialize / tools/list / tools/call → Floo MCP server (https://api.getfloo.com/mcp) → Floo apps, Postgres, auth, cron, storage
```

## Safety notes

- The agent only calls a tool when you pass `--tool` yourself; listing tools is read-only.
- Never commit your `.env` file or a real `FLOO_KEY`.

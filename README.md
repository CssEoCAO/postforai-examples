# PostForAI Examples (`postforai.com`)

Minimal, copy-pasteable examples for **[PostForAI](https://postforai.com)** — a developer-first Social Publishing REST API (`/v1`) and hosted remote **MCP `2025-11-25` server** (`/mcp`) supporting **11 official social platforms** (Instagram, Facebook, TikTok, YouTube, LinkedIn, X, Threads, Pinterest, Discord, Telegram, Bluesky).

> **PT-BR:** Exemplos prontos (MIT) para conectar o servidor MCP remoto `https://postforai.com/mcp` no Claude, ChatGPT, Claude Code, Cursor, VS Code, Gemini CLI, n8n e Make, ou chamar a API REST `/v1` com chaves sandbox `sp_test_` e verificação HMAC de webhooks.

## 1-Click Remote MCP (`https://postforai.com/mcp`)

- **No local `npx` wrapper required** — stateless Streamable HTTP MCP `2025-11-25`.
- **4 public tools without login:** `postforai_list_platforms`, `postforai_get_pricing_and_limits`, `postforai_get_platform_specs`, `postforai_get_documentation`.
- **3 public MCP resources:** `postforai://docs/skill`, `postforai://docs/quickstart`, `postforai://docs/openapi`.
- **24 workspace tools:** OAuth 2.1 (DCR + PKCE S256) or `X-API-Key: sp_live_... | sp_test_...`.

### Claude Code
```bash
claude mcp add --transport http postforai https://postforai.com/mcp
```

### Install the Agent Skill (`/skill.md`)
```bash
mkdir -p .claude/skills/postforai && \
  curl -sSL https://postforai.com/skill.md -o .claude/skills/postforai/SKILL.md
```

### Test a Public MCP Tool (Zero Auth)
```bash
curl -X POST https://postforai.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"postforai_get_pricing_and_limits","arguments":{}}}'
```

## Included Files

- [`mcp/cursor-mcp.json`](./mcp/cursor-mcp.json) — Cursor IDE remote MCP config
- [`mcp/vscode-mcp.json`](./mcp/vscode-mcp.json) — VS Code / GitHub Copilot HTTP MCP config with password prompt
- [`mcp/gemini-settings.json`](./mcp/gemini-settings.json) — Gemini CLI (`~/.gemini/settings.json`)
- [`rest/sandbox-post.sh`](./rest/sandbox-post.sh) — `curl` sandbox post using `sp_test_` and `Idempotency-Key`
- [`rest/node-example.mjs`](./rest/node-example.mjs) — Node 22+ zero-dependency REST post + HMAC-SHA256 webhook verification
- [`rest/python_example.py`](./rest/python_example.py) — Python 3 stdlib REST post + HMAC-SHA256 webhook verification
- [`n8n/postforai-workflow.json`](./n8n/postforai-workflow.json) — Importable n8n workflow with `Idempotency-Key: n8n-{{$execution.id}}` and strict UTC ISO-8601

## Links
- Website & Pricing (Free $0 · Starter $10 · Pro $29 · Scale $99 USD): https://postforai.com
- MCP Client Guides: https://postforai.com/mcp
- Interactive API Reference (Scalar): https://postforai.com/docs/api
- OpenAPI 3.1 Spec: https://postforai.com/openapi.json
- Agent Skill: https://postforai.com/skill.md

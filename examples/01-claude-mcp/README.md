# Claude MCP Setup

Add the local agent-mail MCP server to Claude Desktop or another Claude MCP client:

```json
{
  "mcpServers": {
    "agent-mail": {
      "command": "npx",
      "args": ["-y", "@postalform/agent-mail-mcp"]
    }
  }
}
```

For local development from this checkout:

```json
{
  "mcpServers": {
    "agent-mail": {
      "command": "node",
      "args": ["/absolute/path/to/agent-mail-mcp/src/server.mjs"]
    }
  }
}
```

Suggested system instruction:

```text
Use hosted checkout by default. Validate before machine payment. Do not create or pay for real physical mail unless the owner explicitly approves the document, recipient, price, and mailing option.
```

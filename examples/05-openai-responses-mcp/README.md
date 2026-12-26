# OpenAI Responses Remote MCP

Use PostalForm as a remote MCP server and require approval for calls that can transmit documents, addresses, or payment-related data.

```json
{
  "type": "mcp",
  "server_label": "postalform",
  "server_description": "Create real PostalForm mail drafts, hosted checkout sessions, and order status lookups.",
  "server_url": "https://postalform.com/mcp",
  "require_approval": "always"
}
```

This address returns a checkout link and cannot take payment. For the tools that pay, set `server_url` to `https://postalform.com/mcp/payments`.

Recommended instruction:

```text
Use PostalForm draft tools first. Return hosted checkout for owner review. Do not use machine-payment tools unless the owner explicitly authorized autonomous payment and the client has validated a spend limit outside the prompt.
```

# MCP Client Setup

PostalForm exposes a remote streamable HTTP MCP server:

```text
https://postalform.com/mcp
```

## Generic MCP client

Use this shape when a client accepts remote MCP server configuration:

```json
{
  "mcpServers": {
    "postalform": {
      "url": "https://postalform.com/mcp",
      "transport": "streamable-http"
    }
  }
}
```

## OpenAI Responses API

Use a remote MCP tool and require approval for calls that transmit documents, addresses, or payment-related data:

```json
{
  "type": "mcp",
  "server_label": "postalform",
  "server_description": "Create real PostalForm mail drafts, hosted checkout sessions, machine-payment mail orders, and order status lookups.",
  "server_url": "https://postalform.com/mcp",
  "require_approval": "always"
}
```

## Gemini CLI

```bash
gemini mcp add --transport http postalform https://postalform.com/mcp
```

## Tool-selection guidance

Use draft tools first:

- `postalform.create_letter_order_draft` for text, HTML, Markdown, or RTF letters.
- `postalform.create_order_draft` for PDFs or uploaded PDF tokens.
- `postalform.list_forms`, `postalform.get_form_schema`, and `postalform.create_form_order_draft` for supported workflow forms.
- `postalform.search_addresses` for autocomplete-backed address lookup.
- `postalform.get_order_status` for read-only status checks.

Use `postalform.create_machine_order` only for authorized autonomous payment.


# MCP Client Setup

PostalForm exposes a remote streamable HTTP MCP server:

```text
https://postalform.com/mcp
```

Drafts made here return a checkout link, so a person reviews and pays before anything is mailed.

To let your agent pay with MPP, x402, or a Stripe shared payment token, or to send a bulk letter campaign, connect to this address instead. It has the same tools plus three that take payment:

```text
https://postalform.com/mcp/payments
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
  "server_description": "Create real PostalForm mail drafts, hosted checkout sessions, and order status lookups.",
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

- `postalform.create_letter_order_draft` for plain-text letters. HTML tags and Markdown marks would print as typed.
- `postalform.create_order_draft` for PDFs or uploaded PDF tokens.
- `postalform.list_forms`, `postalform.get_form_schema`, and `postalform.create_form_order_draft` for supported workflow forms.
- `postalform.search_addresses` for autocomplete-backed address lookup.
- `postalform.get_order_status` for read-only status checks.

These tools take payment. They are at `https://postalform.com/mcp/payments`, not at `https://postalform.com/mcp`:

- `postalform.create_machine_order` creates an order or a bulk letter campaign and pays for it through MPP or x402. A single letter can be text, HTML, Markdown, or RTF. The unpaid reply also includes a checkout link, so a person can pay instead.
- `postalform.pay_order` pays for an MPP order: one from `postalform.create_machine_order`, or a draft made at `/mcp/payments` with `payment_protocol: "mpp"` and `buyer_email`.
- `complete_checkout` pays for a draft with a Stripe shared payment token.

Pay with them only after the owner approves the payment. The [approval policy](approval-policy.md) covers MPP and x402.


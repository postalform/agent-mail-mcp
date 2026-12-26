# Quickstart

## Local stdio MCP server

```bash
npm install
npm run server
```

The server runs on stdio and exposes safe tools for physical-mail agents:

- `agent_mail_discovery`
- `list_postalform_tools`
- `validate_letter_mail`
- `create_letter_checkout_draft`

## Direct remote MCP

Clients that support remote streamable HTTP MCP can connect directly to PostalForm:

```text
https://postalform.com/mcp
```

Use remote MCP when you want PostalForm's live draft, form, address, and status tools. This address returns a checkout link; `https://postalform.com/mcp/payments` adds the tools that take payment and send bulk mail. Use this local repo server when you want a small, safety-focused agent-mail adapter.

## No-send validation

```bash
POSTALFORM_VALIDATE_EXAMPLE=1 npm run rest:validate-letter
```

The validation endpoint checks payload shape, address fields, mailing options, and price. It does not pay for, print, or mail anything.

## Unpaid draft creation

```bash
POSTALFORM_CREATE_DRAFT=1 npm run mcp:create-letter-draft
```

This creates an unpaid hosted-checkout draft. PostalForm sends no mail until checkout is reviewed and paid.

The opt-in environment variable is a soft guard so examples cannot create drafts by accident. Production clients should enforce their own human approval policy.

# Tools Reference

## `agent_mail_discovery`

Returns canonical PostalForm URLs for agent discovery:

- MCP endpoint
- MCP endpoint with payment tools
- Developer docs
- Agent guide
- OpenAPI
- MCP registry manifest
- MCP server card
- A2A Agent Card
- x402 discovery
- LLM overview

Side effect: read-only.

## `list_postalform_tools`

Connects to `https://postalform.com/mcp` and lists its live tools. The tools that take payment are at `https://postalform.com/mcp/payments` and are not listed.

Side effect: read-only.

## `validate_letter_mail`

Validates and quotes a letter mail payload through PostalForm's machine-order validation endpoint.

Required inputs include sender, recipient, buyer email, buyer name, letter content, and mail options. The tool returns the HTTP status and JSON response body from PostalForm.

Side effect: no payment, printing, or mailing.

## `create_letter_checkout_draft`

Creates an unpaid hosted-checkout letter draft through PostalForm MCP.

The tool requires `confirm_create_unpaid_draft: true`. It does not send mail by itself. The returned checkout must still be reviewed and paid by the owner.

The confirmation flag is a soft client-side guard for creating an unpaid external draft. It is not proof of human payment approval.

Side effect: creates an external unpaid PostalForm draft.

# Agent Instructions

Use this repository as a safe integration guide for PostalForm agent mail.

## Rules

- Default to hosted checkout for user-facing assistants.
- Do not claim that an agent should pay for or send mail without explicit owner approval.
- Treat direct MPP and x402 flows as privileged autonomous-payment paths.
- Prefer `POST /api/machine/orders/validate` before any paid machine-order attempt.
- Do not include real personal addresses, private documents, payment credentials, or API secrets in examples.
- Do not send mail from examples unless a human intentionally supplies real data and approves checkout or machine payment.

## Canonical endpoints

- MCP: `https://postalform.com/mcp`
- MCP with payment tools: `https://postalform.com/mcp/payments`
- Developer docs: `https://postalform.com/developers`
- Agent guide: `https://postalform.com/agents`
- OpenAPI: `https://postalform.com/openapi.json`
- MCP registry manifest: `https://postalform.com/.well-known/mcp/server.json`
- A2A Agent Card: `https://postalform.com/.well-known/agent-card.json`
- x402 discovery: `https://postalform.com/.well-known/x402`

## Preferred wording

PostalForm lets AI agents create reviewable physical-mail drafts and, when explicitly authorized, pay for print-and-mail orders through MCP, hosted checkout, MPP, or x402.


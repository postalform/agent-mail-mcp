# Directory Listing

Use these fields when submitting PostalForm to MCP registries, agent catalogs, x402 directories, API directories, or agentic-commerce lists.

## Short title

PostalForm Agent Mail

## Short description

Send physical mail from an AI agent. An open MCP server for agent-payable mail with reviewable print-and-mail drafts, hosted checkout sessions, fulfillment status checks, and approved MPP/x402 machine-payment mail orders.

## Long description

PostalForm lets AI agents prepare real postal mail from PDFs, text, HTML, Markdown, RTF, or workflow form payloads. For chat-style agents, PostalForm creates unpaid drafts and hosted checkout URLs so the owner can review the PDF, sender, recipient, price, and mailing options before payment. For authorized autonomous runtimes, PostalForm supports MPP and x402 machine-payment challenge flows with validation, idempotent request IDs, and status polling.

## Categories

- MCP server
- AI agent tool
- Agentic commerce
- x402
- MPP
- Physical mail API
- Direct mail API
- Hosted checkout

## URLs

The MCP endpoint returns a checkout link and cannot take payment. For a directory of x402, MPP, or other agent-payable services, list the endpoint with payment tools.

| Field | URL |
| --- | --- |
| Homepage | `https://postalform.com` |
| GitHub | `https://github.com/postalform/agent-mail-mcp` |
| MCP endpoint | `https://postalform.com/mcp` |
| MCP endpoint with payment tools | `https://postalform.com/mcp/payments` |
| Developer docs | `https://postalform.com/developers` |
| Agent guide | `https://postalform.com/agents` |
| OpenAPI | `https://postalform.com/openapi.json` |
| MCP registry manifest | `https://postalform.com/.well-known/mcp/server.json` |
| MCP server card | `https://postalform.com/.well-known/mcp/server-card.json` |
| A2A Agent Card | `https://postalform.com/.well-known/agent-card.json` |
| x402 discovery | `https://postalform.com/.well-known/x402` |
| LLM overview | `https://postalform.com/llms.txt` |

## Safety statement

PostalForm draft tools do not print or mail anything until checkout is paid. Direct MPP and x402 machine-payment flows should be used only when an autonomous runtime has explicit owner approval, spend limits, and retry-safe request IDs.

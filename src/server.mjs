#!/usr/bin/env node
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import * as z from 'zod/v4'

const POSTALFORM_BASE_URL = process.env.POSTALFORM_BASE_URL || 'https://postalform.com'
const POSTALFORM_MCP_URL = process.env.POSTALFORM_MCP_URL || `${POSTALFORM_BASE_URL}/mcp`
const POSTALFORM_VALIDATE_URL =
  process.env.POSTALFORM_VALIDATE_URL || `${POSTALFORM_BASE_URL}/api/machine/orders/validate`

const manualAddressSchema = z.object({
  line1: z.string().min(1).describe('Street address line 1.'),
  line2: z.string().describe('Unit, suite, or secondary line. Use an empty string if none.'),
  city: z.string().min(1).describe('City or locality.'),
  state: z.string().optional().describe('State, province, or region. Required for US and Canada.'),
  zip: z.string().min(1).describe('ZIP or postal code.'),
  countryCode: z.string().length(2).default('US').describe('Two-letter country code.'),
})

const letterSchema = z.object({
  title: z.string().max(200).optional(),
  body: z.string().min(1).max(20000).describe('Letter body for PostalForm to render.'),
  format: z.enum(['text', 'html', 'markdown', 'rtf']).default('text'),
  signature: z.string().max(2000).optional(),
})

const mailOptionsSchema = {
  letter: letterSchema,
  sender_name: z.string().min(1).max(32),
  sender_address_manual: manualAddressSchema,
  recipient_name: z.string().min(1).max(32),
  recipient_address_manual: manualAddressSchema,
  buyer_name: z.string().min(1).optional(),
  buyer_email: z.string().email().optional(),
  double_sided: z.boolean().default(true),
  color: z.boolean().default(false),
  mail_class: z.enum(['standard', 'priority', 'express']).default('standard'),
}

const server = new McpServer({
  name: 'agent-mail-mcp',
  version: '0.1.0',
})

const jsonText = (value) => ({
  content: [
    {
      type: 'text',
      text: JSON.stringify(value, null, 2),
    },
  ],
})

function normalizeAddress(address, { requireLine2 = false } = {}) {
  const normalized = {
    ...address,
  }

  if (normalized.line2 === null || normalized.line2 === undefined || normalized.line2 === '') {
    if (requireLine2) {
      normalized.line2 = ''
    } else {
      delete normalized.line2
    }
  }

  if (normalized.state === null || normalized.state === undefined || normalized.state === '') {
    delete normalized.state
  }

  return normalized
}

async function withPostalFormClient(callback) {
  const client = new Client({
    name: 'agent-mail-mcp-proxy',
    version: '0.1.0',
  })

  try {
    const transport = new StreamableHTTPClientTransport(new URL(POSTALFORM_MCP_URL))
    await client.connect(transport)
    return await callback(client)
  } finally {
    if (typeof client.close === 'function') {
      await client.close()
    }
  }
}

server.registerTool(
  'agent_mail_discovery',
  {
    title: 'Get PostalForm agent-mail discovery links',
    description:
      'Return canonical PostalForm MCP, OpenAPI, x402, A2A, and documentation URLs for agents that need to send physical mail.',
  },
  async () =>
    jsonText({
      product: 'PostalForm',
      defaultFlow: 'Use MCP draft tools and hosted checkout for human review.',
      mcpEndpoint: POSTALFORM_MCP_URL,
      mcpPaymentsEndpoint: `${POSTALFORM_BASE_URL}/mcp/payments`,
      developerDocs: `${POSTALFORM_BASE_URL}/developers`,
      agentGuide: `${POSTALFORM_BASE_URL}/agents`,
      openapi: `${POSTALFORM_BASE_URL}/openapi.json`,
      mcpRegistryManifest: `${POSTALFORM_BASE_URL}/.well-known/mcp/server.json`,
      mcpServerCard: `${POSTALFORM_BASE_URL}/.well-known/mcp/server-card.json`,
      a2aAgentCard: `${POSTALFORM_BASE_URL}/.well-known/agent-card.json`,
      x402Discovery: `${POSTALFORM_BASE_URL}/.well-known/x402`,
      llms: `${POSTALFORM_BASE_URL}/llms.txt`,
    })
)

server.registerTool(
  'list_postalform_tools',
  {
    title: 'List live PostalForm MCP tools',
    description: 'Read-only check that connects to PostalForm MCP and lists the live tool names.',
  },
  async () =>
    withPostalFormClient(async (client) => {
      const result = await client.listTools()
      return jsonText({
        mcpEndpoint: POSTALFORM_MCP_URL,
        tools: (result.tools || []).map((tool) => ({
          name: tool.name,
          description: tool.description || null,
        })),
      })
    })
)

server.registerTool(
  'validate_letter_mail',
  {
    title: 'Validate a letter mail payload',
    description:
      'Validate and quote a PostalForm machine-order letter payload without payment, printing, or mailing.',
    inputSchema: {
      ...mailOptionsSchema,
      buyer_name: z.string().min(1),
      buyer_email: z.string().email(),
      request_id: z.string().uuid().optional(),
    },
  },
  async (args) => {
    const payload = {
      request_id: args.request_id || crypto.randomUUID(),
      buyer_name: args.buyer_name,
      buyer_email: args.buyer_email,
      letter: args.letter,
      sender_name: args.sender_name,
      sender_address_type: 'Manual',
      sender_address_manual: normalizeAddress(args.sender_address_manual),
      recipient_name: args.recipient_name,
      recipient_address_type: 'Manual',
      recipient_address_manual: normalizeAddress(args.recipient_address_manual),
      double_sided: args.double_sided,
      color: args.color,
      mail_class: args.mail_class,
    }

    const response = await fetch(POSTALFORM_VALIDATE_URL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'user-agent': 'agent-mail-mcp/0.1 validate-letter-mail',
      },
      body: JSON.stringify(payload),
    })

    const body = await response.json().catch(async () => ({ raw: await response.text() }))
    return jsonText({
      status: response.status,
      note: 'Validation does not pay for, print, or mail anything.',
      body,
    })
  }
)

server.registerTool(
  'create_letter_checkout_draft',
  {
    title: 'Create an unpaid PostalForm letter checkout draft',
    description:
      'Create an unpaid hosted-checkout draft through PostalForm MCP. This does not send mail until a human reviews and pays checkout.',
    inputSchema: {
      ...mailOptionsSchema,
      request_id: z.string().uuid().optional(),
      confirm_create_unpaid_draft: z
        .boolean()
        .describe('Must be true to create an external unpaid PostalForm draft. This is a soft client-side guard, not a payment approval.'),
    },
  },
  async (args) => {
    if (!args.confirm_create_unpaid_draft) {
      return jsonText({
        error: 'confirmation_required',
        message:
          'Set confirm_create_unpaid_draft=true only after the owner agrees to create an unpaid PostalForm draft.',
      })
    }

    return withPostalFormClient(async (client) => {
      const result = await client.callTool({
        name: 'postalform.create_letter_order_draft',
        arguments: {
          request_id: args.request_id,
          letter: {
            title: args.letter.title,
            body: args.letter.body,
            signature: args.letter.signature,
          },
          sender_name: args.sender_name,
          sender_address_type: 'Manual',
          sender_address_manual: normalizeAddress(args.sender_address_manual, { requireLine2: true }),
          recipient_name: args.recipient_name,
          recipient_address_type: 'Manual',
          recipient_address_manual: normalizeAddress(args.recipient_address_manual, { requireLine2: true }),
          double_sided: args.double_sided,
          color: args.color,
          mail_class: args.mail_class,
        },
      })

      return jsonText({
        note: 'No mail is sent until the returned checkout is reviewed and paid.',
        result,
      })
    })
  }
)

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('agent-mail-mcp running on stdio')
}

main().catch((error) => {
  console.error('agent-mail-mcp failed:', error)
  process.exit(1)
})

import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const REQUIRED_ENDPOINTS = [
  {
    label: 'MCP registry manifest',
    url: 'https://postalform.com/.well-known/mcp/server.json',
    type: 'json',
    expect: (body) =>
      body.name === 'com.postalform/postalform' &&
      Array.isArray(body.remotes) &&
      body.remotes.some((remote) => remote.url === 'https://postalform.com/mcp'),
  },
  {
    label: 'MCP server card',
    url: 'https://postalform.com/.well-known/mcp/server-card.json',
    type: 'json',
    expect: (body) => body.transport?.endpoint === '/mcp',
  },
  {
    label: 'A2A Agent Card',
    url: 'https://postalform.com/.well-known/agent-card.json',
    type: 'json',
    expect: (body) =>
      body.name === 'PostalForm' &&
      body.provider?.url === 'https://postalform.com' &&
      Array.isArray(body.skills),
  },
  {
    label: 'x402 discovery',
    url: 'https://postalform.com/.well-known/x402',
    type: 'json',
    expect: (body) =>
      body.resources?.['/api/machine/orders']?.protocol === 'x402' &&
      Boolean(body.resources?.['/api/machine/orders']?.validate),
  },
  {
    label: 'OpenAPI',
    url: 'https://postalform.com/openapi.json',
    type: 'json',
    expect: (body) => body.openapi && body.info?.title,
  },
  {
    label: 'LLM overview',
    url: 'https://postalform.com/llms.txt',
    type: 'text',
    expect: (body) => body.includes('PostalForm') && body.includes('/mcp'),
  },
]

const REQUIRED_MCP_TOOLS = [
  'postalform.create_letter_order_draft',
  'postalform.create_machine_order',
  'postalform.get_order_status',
]

const failures = []

for (const endpoint of REQUIRED_ENDPOINTS) {
  const response = await fetch(endpoint.url, {
    headers: {
      accept: endpoint.type === 'json' ? 'application/json' : 'text/plain',
      'user-agent': 'postalform-agent-mail-discovery-check/0.1',
    },
  })

  if (!response.ok) {
    failures.push(`${endpoint.label}: ${response.status} ${response.statusText}`)
    continue
  }

  const body = endpoint.type === 'json' ? await response.json() : await response.text()
  if (!endpoint.expect(body)) {
    failures.push(`${endpoint.label}: response did not match expected PostalForm discovery shape`)
  } else {
    console.log(`ok - ${endpoint.label}`)
  }
}

const client = new Client({
  name: 'agent-mail-mcp-discovery-check',
  version: '0.1.0',
})

try {
  const transport = new StreamableHTTPClientTransport(new URL('https://postalform.com/mcp'))
  await client.connect(transport)
  const result = await client.listTools()
  const toolNames = new Set((result.tools || []).map((tool) => tool.name))

  for (const toolName of REQUIRED_MCP_TOOLS) {
    if (!toolNames.has(toolName)) {
      failures.push(`PostalForm MCP tool missing: ${toolName}`)
    }
  }

  if (REQUIRED_MCP_TOOLS.every((toolName) => toolNames.has(toolName))) {
    console.log('ok - required PostalForm MCP tools')
  }
} catch (error) {
  failures.push(`PostalForm MCP tools: ${error.message}`)
} finally {
  if (typeof client.close === 'function') {
    await client.close()
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exitCode = 1
}

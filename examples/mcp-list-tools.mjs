import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const serverUrl = new URL(process.env.POSTALFORM_MCP_URL || 'https://postalform.com/mcp')

const client = new Client({
  name: 'postalform-agent-mail-list-tools',
  version: '0.1.0',
})

try {
  const transport = new StreamableHTTPClientTransport(serverUrl)
  await client.connect(transport)

  const result = await client.listTools()
  const tools = result.tools || []

  console.log(`Connected to ${serverUrl}`)
  console.log(`Found ${tools.length} PostalForm tools`)
  for (const tool of tools) {
    console.log(`- ${tool.name}: ${tool.description || 'No description'}`)
  }
} finally {
  if (typeof client.close === 'function') {
    await client.close()
  }
}


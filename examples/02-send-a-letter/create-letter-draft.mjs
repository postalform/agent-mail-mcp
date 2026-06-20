import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

if (process.env.POSTALFORM_CREATE_DRAFT !== '1') {
  console.error('Refusing to create an external draft by default.')
  console.error('Set POSTALFORM_CREATE_DRAFT=1 after reviewing and editing this example.')
  process.exit(1)
}

const serverUrl = new URL(process.env.POSTALFORM_MCP_URL || 'https://postalform.com/mcp')

const client = new Client({
  name: 'postalform-agent-mail-draft-example',
  version: '0.1.0',
})

const draftArguments = {
  letter: {
    title: 'Payment demand',
    body: [
      'Hello,',
      '',
      'This is an example letter draft created by an agent.',
      'Review the generated PDF, recipient, mailing options, and price before payment.',
      '',
      'Sincerely,',
      'Sender Example',
    ].join('\n'),
    signature: 'Sender Example',
  },
  sender_name: 'Sender Example',
  sender_address_type: 'Manual',
  sender_address_manual: {
    line1: '123 Sender St',
    line2: '',
    city: 'Springfield',
    state: 'IL',
    zip: '62701',
  },
  recipient_name: 'Recipient Example',
  recipient_address_type: 'Manual',
  recipient_address_manual: {
    line1: '456 Recipient Ave',
    line2: '',
    city: 'Springfield',
    state: 'IL',
    zip: '62701',
  },
}

try {
  const transport = new StreamableHTTPClientTransport(serverUrl)
  await client.connect(transport)

  const draft = await client.callTool({
    name: 'postalform.create_letter_order_draft',
    arguments: draftArguments,
  })

  console.log(JSON.stringify(draft, null, 2))
  console.error('No mail is sent until the checkout URL is reviewed and paid.')
} finally {
  if (typeof client.close === 'function') {
    await client.close()
  }
}

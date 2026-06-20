if (process.env.POSTALFORM_VALIDATE_EXAMPLE !== '1') {
  console.error('Refusing to send data to the validation endpoint by default.')
  console.error('Set POSTALFORM_VALIDATE_EXAMPLE=1 after reviewing and editing this payload.')
  process.exit(1)
}

const endpoint =
  process.env.POSTALFORM_VALIDATE_URL || 'https://postalform.com/api/machine/orders/validate'

const payload = {
  request_id: crypto.randomUUID(),
  buyer_name: 'Agent Owner',
  buyer_email: 'owner@example.com',
  letter: {
    title: 'Agent-created letter',
    body: 'Hello,\n\nThis is a validate-only PostalForm machine-order payload.\n\nSincerely,\nAgent Owner',
    format: 'text',
    signature: 'Agent Owner',
  },
  sender_name: 'Agent Owner',
  sender_address_type: 'Manual',
  sender_address_manual: {
    line1: '123 Sender St',
    city: 'Springfield',
    state: 'IL',
    zip: '62701',
    countryCode: 'US',
  },
  recipient_name: 'Recipient Example',
  recipient_address_type: 'Manual',
  recipient_address_manual: {
    line1: '456 Recipient Ave',
    city: 'Springfield',
    state: 'IL',
    zip: '62701',
    countryCode: 'US',
  },
  double_sided: true,
  color: false,
  mail_class: 'standard',
}

const response = await fetch(endpoint, {
  method: 'POST',
  headers: {
    accept: 'application/json',
    'content-type': 'application/json',
    'user-agent': 'postalform-agent-mail-validate-example/0.1',
  },
  body: JSON.stringify(payload),
})

const text = await response.text()
let body
try {
  body = JSON.parse(text)
} catch {
  body = text
}

console.log(JSON.stringify({ status: response.status, body }, null, 2))
console.error('Validation does not pay for or send mail.')


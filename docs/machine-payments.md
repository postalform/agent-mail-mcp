# Machine Payments with PostalForm

PostalForm supports direct machine-payment flows for agents that need to create and pay for real mail orders without a user completing hosted checkout.

Use these flows only with explicit owner approval and spend controls.

The steps below use the REST API. To pay through MCP instead, connect to `https://postalform.com/mcp/payments` and see [MCP Client Setup](mcp-client-setup.md).

## x402

Canonical discovery:

```text
https://postalform.com/.well-known/x402
```

Mail order flow:

1. Validate: `POST https://postalform.com/api/machine/orders/validate`
2. Create unpaid order: `POST https://postalform.com/api/machine/orders`
3. Receive `402 Payment Required` and `PAYMENT-REQUIRED`.
4. Pay using an x402-compatible client.
5. Retry the same request with the payment signature.
6. Poll status: `GET https://postalform.com/api/machine/orders/:id`

Use the same `request_id` when retrying after payment.

## MPP

MPP (Machine Payment Protocol) guide:

```text
https://postalform.com/mpp-mail.md
```

Mail order flow:

1. Validate: `POST https://postalform.com/api/machine/mpp/orders/validate`
2. Create unpaid order: `POST https://postalform.com/api/machine/mpp/orders`
3. Receive `402` and `WWW-Authenticate: Payment ...`.
4. Answer the selected MPP challenge with a supported credential.
5. Retry with `Authorization: Payment ...`.
6. Poll status: `GET https://postalform.com/api/machine/mpp/orders/:id`

## Supported document sources

Provide exactly one of:

- `pdf`
- `letter`
- `form`

Letter payloads may use `text`, `html`, `markdown`, or `rtf`. Workflow forms should be discovered through:

- `GET https://postalform.com/api/machine/forms`
- `GET https://postalform.com/api/machine/forms/{slug}/schema`

## Practical guardrails

- Validate before payment.
- Reuse `request_id` for payment retries.
- Enforce spend limits outside the prompt.
- Show previews when available.
- Store the order id and payment receipt.
- Keep hosted checkout as the default for chat UIs.

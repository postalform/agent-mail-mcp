# Compliance and Abuse Guardrails

Physical mail is a real-world action. Agent runtimes should treat it differently from ordinary text generation.

## Default policy

Use hosted checkout unless the owner has explicitly enabled autonomous machine payment. Hosted checkout keeps the irreversible step outside the model call: the owner reviews the document, addresses, service level, and price before payment.

## Direct payment policy

Allow MPP or x402 physical mail only when all of these are true:

1. The owner explicitly authorized autonomous mail spend.
2. The client enforces a spend limit outside the prompt.
3. The payload was validated before payment.
4. The request uses a stable `request_id` for retries.
5. The recipient, document, price, and mail class are permitted by policy.
6. The client stores the order id and can poll status.

## Disallowed examples

- Spam, harassment, threats, impersonation, fraud, or illegal content.
- Attempts to mail checks, keys, ID cards, drugs, weapons, or physical packages.
- Legal advice, notarization, process serving, guaranteed delivery, or emergency use.
- Raw card details, seed phrases, private keys, or payment credentials in prompts.

## Privacy

Agents should minimize address and document exposure. Do not log letter bodies, PDFs, addresses, payment headers, or checkout URLs unless the owner has an explicit retention policy.

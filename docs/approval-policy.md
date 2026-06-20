# Approval Policy for Physical-Mail Agents

Use this policy when an agent can create or pay for real postal mail.

## Default mode

Default to hosted checkout. The agent may prepare a draft, but the owner reviews and pays in PostalForm checkout before anything is printed or mailed.

## Direct-payment mode

Allow MPP or x402 only when all of these are true:

1. The owner explicitly authorized autonomous payment.
2. The client enforces a spend limit outside the model prompt.
3. The payload uses a stable `request_id`.
4. The agent validated the payload before payment.
5. The agent shows a PDF preview when available.
6. The recipient, destination country, mail class, and proof options are allowed by policy.
7. The client stores the order id and can poll status after payment.

## User confirmation text

Before hosted checkout:

```text
I prepared a PostalForm mail draft. Please review the PDF, sender address, recipient address, mailing option, and price in checkout before payment.
```

Before direct machine payment:

```text
This will pay for and create a real PostalForm mail order. Confirm that the recipient, document, price, and mailing option are approved under your agent spend policy.
```

## Disallowed uses

- Spam or unsolicited bulk abuse.
- Harassment, impersonation, fraud, or illegal content.
- Physical originals, checks, keys, ID cards, or packages.
- Legal advice, notarization, process serving, or guaranteed delivery claims.
- Raw card handling inside an agent prompt or example script.


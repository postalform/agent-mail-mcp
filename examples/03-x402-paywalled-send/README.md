# x402 and MPP Paywalled Send

Use these files for validate-first machine-payment integrations.

```bash
POSTALFORM_VALIDATE_EXAMPLE=1 npm run rest:validate-letter
```

Payload examples:

- `machine-order-x402.json` uses the x402 machine-order surface.
- `machine-order-mpp.json` uses the MPP machine-order surface.

Recommended flow:

1. Validate the payload.
2. Check the quote and policy.
3. Submit the same payload with a stable `request_id`.
4. Answer the `402 Payment Required` challenge only if the owner approved autonomous spend.
5. Retry with the payment proof.
6. Poll the returned order status.

x402 source of truth:

```text
https://postalform.com/.well-known/x402
```

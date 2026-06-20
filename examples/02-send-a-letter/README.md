# Send a Letter Draft

This example creates an unpaid PostalForm hosted-checkout draft through the live remote MCP server.

```bash
POSTALFORM_CREATE_DRAFT=1 npm run mcp:create-letter-draft
```

The script refuses to run unless `POSTALFORM_CREATE_DRAFT=1` is set. It does not pay for or send mail. It returns MCP tool output that should include a hosted checkout flow for review.

Before using real data, edit `create-letter-draft.mjs` with the owner-approved sender, recipient, body, and mailing options.

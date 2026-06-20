# Contributing

Contributions are welcome when they make PostalForm agent-mail integrations safer, clearer, or easier to discover.

## Good contributions

- More client setup examples for MCP-capable runtimes.
- Safer validation or preview-first examples.
- Directory listing improvements for MCP, x402, agent, or API catalogs.
- Documentation that clarifies side effects, approval boundaries, and retries.

## Avoid

- Examples that send real mail by default.
- Raw card handling.
- Hardcoded personal data, private documents, or payment credentials.
- Claims that MPP or x402 should be the default for chat assistants.

Run checks before opening a pull request:

```bash
npm install
npm run check
```


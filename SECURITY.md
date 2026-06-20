# Security Policy

PostalForm examples can involve private documents, addresses, and payment-related workflows. Treat all such data as sensitive.

## Supported versions

This repository contains examples and documentation. Use the latest `main` branch.

## Reporting vulnerabilities

Report vulnerabilities privately to support@postalform.com. Do not post private documents, addresses, credentials, payment data, or exploit details in public issues.

## Example safety

- The MCP list-tools example is read-only.
- The REST validation example uses a no-payment validation endpoint.
- The draft example is guarded by `POSTALFORM_CREATE_DRAFT=1` and creates an unpaid checkout draft only.
- No example stores secrets.
- No example sends mail unless a human later completes checkout or an authorized machine-payment retry is performed outside the guarded sample.


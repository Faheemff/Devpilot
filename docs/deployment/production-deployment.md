# Production deployment

Production deployment is not configured yet. Before a public release:

- Choose hosting for the Next.js web app, NestJS API, and PostgreSQL with backups and point-in-time recovery.
- Configure distinct secrets and OAuth callbacks per environment; store credentials in a secret manager.
- Configure SMTP with verified sender domains and delivery monitoring.
- Terminate TLS and set `APPLICATION_URL` and `API_URL` to the deployed origins.
- Replace local Compose credentials; never use the development database password in production.
- Use a shared rate-limit store before running multiple web instances.
- Add structured logs, monitoring, alerting, retention controls, and a recovery procedure.
- Review migrations, dependency audit output, authorization boundaries, and deployment permissions.
- Ensure pull request workflows cannot access production secrets.

No deployment workflow or production environment is included in this foundation phase.

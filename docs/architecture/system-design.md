# System design

## Current foundation

The repository is a pnpm workspace with three packages:

- `apps/web`: Next.js public site, Better Auth routes, sign-in and sign-up forms, protected dashboard shell.
- `apps/api`: NestJS REST API with a health endpoint and generated OpenAPI documentation.
- `packages/database`: Prisma schema and PostgreSQL client shared by server-side applications.

The web app and API run as separate services. In the initial phase, authentication and the dashboard are served by the web app. The API does not yet expose product data routes; its health endpoint is intentionally public and contains no user data.

## Authentication flow

Better Auth handles email/password hashing, verification tokens, OAuth state, and sessions. Session cookies are HTTP-only, same-site, and secure in production. OAuth tokens are encrypted before database storage, and implicit account linking is disabled. Server-rendered dashboard routes verify the session against the database before returning account information. Email callbacks use SMTP configuration; without SMTP, verification and reset emails cannot be delivered. GitHub sign-in is enabled only when both OAuth credentials are present.

## Data boundaries

Identity tables are isolated in the database package. Repository, analysis, organization, and AI tables will be introduced with the phases that define their access rules. Every future query that returns repository or organization data must bind the lookup to the authenticated tenant.

## Background work

Repository discovery and analysis must be asynchronous and resource bounded. A worker and Redis/BullMQ are deferred until Phase 3 so the foundation does not run an unused queue service.

## Planned AI pipeline

See [AI pipeline](ai-pipeline.md). Repository content will be treated as untrusted, and code will not be executed by default.

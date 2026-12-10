# Local development setup

## Prerequisites

- Node.js 22.12 or newer. Node 24 LTS is recommended for current CI tooling.
- Corepack and pnpm 11.25.0.
- Docker Compose for the PostgreSQL 17 + pgvector development database.
- SMTP credentials for email verification and password reset.
- Optional GitHub OAuth app credentials for GitHub sign-in.

## Setup

From the repository root in PowerShell:

```powershell
Copy-Item .env.example .env
```

Generate an `AUTH_SECRET` and replace the example value in `.env`:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Set SMTP variables for real verification and reset emails. Set GitHub OAuth credentials only if you configured an OAuth app; the application hides the provider button otherwise.

```powershell
corepack enable
corepack use pnpm@11.25.0
pnpm install
docker compose up -d postgres
pnpm db:generate
pnpm db:migrate
pnpm dev
```

The PostgreSQL local password in Compose is for development only. Do not reuse it outside local development.

To run the web and API apps in containers as well, use `docker compose --profile apps up --build`; Compose applies checked-in migrations first. To run the apps natively with hot reload, keep PostgreSQL in Compose and use `pnpm dev` from the repository root.

## URLs

- Web: `http://localhost:3000`
- API health: `http://localhost:4000/api/v1/health`
- OpenAPI UI: `http://localhost:4000/api/docs`

## Quality checks

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

If the database schema changes, regenerate Prisma Client and create a reviewed migration before restarting the applications.

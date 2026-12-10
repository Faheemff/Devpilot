# Security model

## Current controls

- Better Auth handles password hashing, sessions, OAuth state, email verification, and reset tokens.
- OAuth provider tokens are encrypted at rest by Better Auth before database storage; implicit account linking is disabled.
- Dashboard routes validate sessions server-side. Cookie existence alone is never treated as authorization.
- Session cookies use HTTP-only and same-site attributes; production cookies are secure.
- Better Auth rate limiting is enabled for authentication requests, with stricter limits on credential endpoints. The current in-memory store is for a single instance only.
- The API uses Helmet, request body size limits, validation pipes, and an explicit CORS origin.
- The web app sets basic browser security headers and does not expose secrets to the client.

## Operational requirements

Configure a high-entropy `AUTH_SECRET`, real SMTP credentials, TLS, and a production PostgreSQL service before deployment. Keep OAuth secrets server-side. The in-memory auth rate limiter is suitable only for a single application instance; use shared storage before horizontal scaling.

## Limitations

No independent security audit has been completed. The current API has no repository endpoints, tenant model, webhook receiver, or background worker. Do not treat this foundation as a completed SaaS security review.

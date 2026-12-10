# Coding standards

- Use strict TypeScript and avoid `any`.
- Validate inputs at application boundaries.
- Keep controllers thin and business logic testable.
- Keep server-only credentials and database access out of browser bundles.
- Use explicit authorization before tenant-scoped data access.
- Handle loading, empty, and error states in user-facing flows.
- Do not label planned or AI-generated behavior as confirmed functionality.
- Do not execute repository code as part of analysis.
- Format and lint with Biome; add tests for meaningful behavior changes.
- Update the docs and changelog when user-visible behavior changes.

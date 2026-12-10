# Contributing

Thanks for helping improve DevPilot AI. The project is in its foundation phase, so focused issues and small, reviewable pull requests are especially helpful.

## Before starting

- Check the roadmap and existing issues before beginning a large change.
- For substantial work, open an issue first to agree on scope.
- Maintainers may mark clearly scoped newcomer tasks with `good first issue`.
- Do not send repository source code to external services without explicit product consent.
- Do not execute untrusted repository code as part of analysis.

## Local setup

Follow [the local development guide](docs/development/local-setup.md). Use Node.js 22.12+ and pnpm 11.25.0. Keep `.env` local and never put credentials in source control.

## Pull requests

- Use a focused branch and a conventional commit message (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, or `chore:`).
- Include tests for changed behavior where practical.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.
- Update documentation when behavior or setup changes.
- Describe security implications and any required environment variables.
- Do not claim planned features are available until they are implemented.

## Code style

Use strict TypeScript, validate external inputs, keep business logic out of controllers, handle errors explicitly, and prefer small modules over speculative abstractions. Biome is the formatter and linter.

## Questions

Open a discussion or issue with a short reproduction and relevant environment details. Remove tokens and personal data from logs before sharing them.

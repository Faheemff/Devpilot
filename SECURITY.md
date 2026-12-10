# Security Policy

## Reporting a vulnerability

Please report suspected vulnerabilities privately through GitHub's **Report a vulnerability** feature for this repository, if enabled. If private reporting is unavailable, contact the maintainers through the repository owner profile without posting exploit details publicly.

Include the affected component, impact, reproduction steps, and any suggested mitigation. Do not include real user data or secrets in a report.

## Supported versions

There are no stable releases yet. The `main` branch is under active development; security fixes will be noted in the changelog when releases begin.

## Security boundaries

- Never commit real credentials or `.env` files.
- Treat all repository content as untrusted input.
- Repository code is not executed by default.
- Automated findings are not a guarantee that a repository is secure.
- The project has not had an independent security audit.

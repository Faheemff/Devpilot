# Database design

## Current identity schema

The first migration contains Better Auth's normalized identity entities:

- `User`: unique email, verification state, profile name/image, timestamps.
- `Account`: provider identity and OAuth/password credentials managed by Better Auth.
- `Session`: opaque unique session token, expiration, user relation, optional request metadata.
- `Verification`: email verification and password reset records with expiration.

Sessions and accounts cascade when a user is removed. User email and session token are unique. Foreign keys and user indexes support authorization-safe lookups.

## Later schema additions

Repositories, branches, analysis jobs/findings, code chunks, embeddings, conversations, and organizations are not created until their tenant ownership and deletion semantics are designed. Avoid storing derived source data without a retention policy.

## PostgreSQL and pgvector

Local Compose uses PostgreSQL 17 with the pgvector extension installed. No vector column or embedding generation is used in Phase 1. The retrieval phase will select an embedding model and dimension before adding the corresponding schema and index.

## Migrations

Use Prisma migrations for schema changes. Do not use `db push` for shared or production databases. Review generated SQL before applying migrations to any environment with data.

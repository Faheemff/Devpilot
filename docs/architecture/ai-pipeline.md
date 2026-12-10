# AI pipeline (planned)

No AI requests or codebase ingestion are implemented in Phase 1. The planned pipeline is:

1. Validate repository identity and user authorization.
2. Enumerate permitted files with size, count, and path limits.
3. Exclude binary, generated, ignored, and secret-bearing content where appropriate.
4. Parse supported formats and preserve file path and line metadata.
5. Chunk code and documentation with language-aware boundaries.
6. Generate embeddings through a provider interface and store them with tenant and repository ownership.
7. Retrieve relevant chunks for a question and enforce authorization again.
8. Ask the selected model for a grounded response with source references.
9. Validate output structure and redact sensitive data before persistence or display.

Repository text and prompts are untrusted. The system must defend against prompt injection, never execute repository code by default, and distinguish automated evidence from AI-generated suggestions. Answers must communicate when retrieved context is insufficient.

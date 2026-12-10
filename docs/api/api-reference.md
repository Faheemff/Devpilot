# API reference

The NestJS OpenAPI document is available at `/api/docs` while the API runs locally.

## Current endpoint

### `GET /api/v1/health`

Returns process health only:

```json
{
  "status": "ok",
  "service": "api",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

No repository, analysis, AI, or billing routes are exposed yet. New endpoints must define validation, authorization, tenant-scoped data access, pagination where relevant, and documented error responses before release.

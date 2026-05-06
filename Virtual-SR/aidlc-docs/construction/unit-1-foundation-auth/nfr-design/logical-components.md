# Unit 1: Foundation & Auth — Logical Components

## Component Map

```
[Client Browser]
      |
      | HTTPS (TLS enforced by Render/Vercel)
      |
[Vercel CDN] ──── serves React SPA (static assets)
      |
      | API calls (HTTPS)
      |
[Render Web Service]
  ├── Helmet middleware        (security headers — SECURITY-04)
  ├── CORS middleware          (origin whitelist — SECURITY-08)
  ├── express-rate-limit       (global: 100/15min, login: 5/15min)
  ├── express.json()           (body parser, 10KB limit)
  ├── requestId middleware     (UUID per request for log correlation)
  ├── Winston logger           (structured JSON, no PII)
  ├── Auth Router
  │   ├── POST /register       → ValidationMiddleware → AuthController
  │   ├── POST /login          → RateLimitMiddleware(strict) → ValidationMiddleware → AuthController
  │   ├── POST /forgot-password → ValidationMiddleware → AuthController
  │   └── POST /reset-password  → ValidationMiddleware → AuthController
  ├── [Protected routes]       → AuthMiddleware → ...
  └── Global Error Handler     (catch-all, generic response)
      |
[Prisma Client] ──── connection pool (max 5)
      |
[PlanetScale MySQL] (TLS enforced by PlanetScale)

[Resend API] ←── EmailService (password reset emails only)
```

## Middleware Execution Order
1. Helmet (sets security headers on every response)
2. CORS (validates origin)
3. express.json() (parse body)
4. requestId (inject correlation ID)
5. Global rate limit (100/15min)
6. Route-specific middleware (auth, validation, strict rate limit)
7. Controller
8. Global error handler (catches anything that calls next(err))

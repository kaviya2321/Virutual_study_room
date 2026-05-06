# Unit 1: Foundation & Auth — NFR Requirements

## Performance
- NFR-P1: Auth endpoints (register, login) respond within 500ms under normal load
- NFR-P2: JWT validation middleware adds < 5ms overhead per request
- NFR-P3: Landing page Lighthouse performance score ≥ 80 (Vite code splitting, lazy loading)
- NFR-P4: bcrypt cost factor 12 (target ~250ms hash time — acceptable for auth, deters brute force)

## Security (Security Extension — all blocking)
- NFR-S1: Passwords hashed with bcrypt cost 12 (SECURITY-12)
- NFR-S2: JWT signed with HS256, validated server-side on every protected request (SECURITY-08)
- NFR-S3: Login rate limited: 5 attempts per IP per 15 minutes (SECURITY-12, SECURITY-11)
- NFR-S4: All API endpoints rate limited: 100 req/15min per IP (SECURITY-11)
- NFR-S5: HTTP security headers via Helmet.js (SECURITY-04)
- NFR-S6: CORS restricted to VITE_CLIENT_URL env var only (SECURITY-08)
- NFR-S7: All inputs validated and sanitized via express-validator (SECURITY-05)
- NFR-S8: No secrets in source code — all via environment variables (SECURITY-12)
- NFR-S9: Password reset token stored as SHA-256 hash, raw token only in email (SECURITY-12)
- NFR-S10: Generic error messages to clients — no stack traces, no internal details (SECURITY-09, SECURITY-15)
- NFR-S11: Structured logging via Winston — no PII or passwords in logs (SECURITY-03)
- NFR-S12: Global error handler catches all unhandled errors (SECURITY-15)
- NFR-S13: package-lock.json committed; no unused dependencies (SECURITY-10)

## Scalability
- NFR-SC1: Stateless backend — no server-side session storage; JWT enables horizontal scaling
- NFR-SC2: Prisma connection pooling configured for Render free tier (max 5 connections for PlanetScale free)

## Availability
- NFR-A1: Render free tier — accepts cold start latency (up to 30s after inactivity)
- NFR-A2: Graceful shutdown handler (SIGTERM) — close DB connections before exit

## Maintainability
- NFR-M1: .env.example files document all required environment variables
- NFR-M2: Winston logger with log levels (error, warn, info, debug) — level controlled by LOG_LEVEL env var
- NFR-M3: Modular Express router structure — one file per resource
- NFR-M4: Prisma schema as single source of truth for DB structure

## Usability
- NFR-U1: Fully responsive — mobile 320px+, tablet 768px+, desktop 1024px+
- NFR-U2: Dark theme throughout with purple-blue gradient accents
- NFR-U3: Form validation errors shown inline, not as alerts
- NFR-U4: Loading states on all async form submissions

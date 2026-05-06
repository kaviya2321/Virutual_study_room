# Unit 1: Foundation & Auth — NFR Design Patterns

## Security Patterns

### Pattern: Layered Auth Middleware (SECURITY-08)
```
Request → RateLimitMiddleware → ValidationMiddleware → AuthMiddleware → Controller
```
Every protected route passes through all three middleware layers in order. No controller logic executes without passing all gates.

### Pattern: Fail-Closed Error Handling (SECURITY-15)
Global error handler is the last Express middleware. Any unhandled error:
1. Logs full error via Winston (server-side only)
2. Returns `{ error: "Internal server error" }` with 500 status
3. Never exposes stack traces, file paths, or DB details to client

### Pattern: Constant-Time Auth Responses (SECURITY-12)
Login always calls `bcrypt.compare()` even when user is not found (compare against a dummy hash). Prevents timing attacks that reveal whether an email is registered.

### Pattern: Token Hashing for Reset (SECURITY-12)
Raw reset token never stored in DB. Only SHA-256 hash stored. Even if DB is compromised, tokens cannot be used without the raw value sent only via email.

### Pattern: Defense in Depth (SECURITY-11)
Three independent layers protect against abuse:
1. express-rate-limit (IP-based, in-memory)
2. express-validator (input rejection before business logic)
3. Prisma parameterized queries (injection prevention at DB layer)

## Performance Patterns

### Pattern: Stateless JWT (NFR-SC1)
No session store. JWT payload carries all needed identity info. Enables Render free tier horizontal scaling without sticky sessions.

### Pattern: Prisma Connection Pool
```js
// prisma/schema.prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
  relationMode = "prisma"  // PlanetScale compatibility
}
```
Connection limit set via DATABASE_URL `?connection_limit=5` for PlanetScale free tier.

## Resilience Patterns

### Pattern: Graceful Shutdown
```
SIGTERM received
  → Stop accepting new connections
  → Wait for in-flight requests (5s timeout)
  → Disconnect Prisma client
  → Exit 0
```

### Pattern: Async Error Propagation
All async route handlers wrapped in try/catch that calls `next(error)`. No unhandled promise rejections reach the process level.

## Logging Pattern (SECURITY-03)

### Winston Configuration
```
Transports:
  - Console (development): colorized, human-readable
  - Console (production): JSON structured output

Log format: { timestamp, level, message, requestId, ...meta }

Sensitive field filter: strip 'password', 'token', 'authorization' from all log meta
```

### Request Correlation
Each request gets a UUID `requestId` injected by middleware. All logs within a request lifecycle include this ID for tracing.

# Unit 1: Foundation & Auth — Business Rules

## BR-01: Registration Validation
- Username: 3–50 characters, alphanumeric and underscores only, unique (case-insensitive)
- Email: valid RFC 5321 format, unique (case-insensitive)
- Password: minimum 8 characters
- On success: hash password with bcrypt cost 12, create user, issue JWT, return user + token
- On duplicate email: return 409 "Email already in use"
- On duplicate username: return 409 "Username already taken"

## BR-02: Login Validation
- Email must exist in database (case-insensitive lookup)
- Password must match stored bcrypt hash (constant-time comparison)
- On invalid credentials: return 401 "Invalid email or password" (same message for both cases — no enumeration)
- Rate limit: max 5 failed attempts per IP per 15 minutes → return 429 with retry-after header
- On success: issue JWT (7-day expiry), return user + token

## BR-03: JWT Token Rules
- Algorithm: HS256
- Payload: `{ sub: userId, iat, exp }`
- Expiry: 7 days from issue
- Validation on every protected request: verify signature, check exp, extract sub
- Invalid/expired token: return 401 "Unauthorized"
- Token is stateless — no server-side session storage

## BR-04: Password Reset Flow
- Step 1 (request): Accept email → if user exists, generate 32-byte random hex token → hash with SHA-256 → store hash + expiry (now + 1h) on user → send raw token in reset URL via Resend
- Step 1 (no-user case): Return same success response regardless of whether email exists (prevent enumeration)
- Step 2 (reset): Accept raw token + new password → hash raw token → find user by hash → check expiry → validate new password (min 8 chars) → hash new password → update user → clear resetToken + resetTokenExpires → return success
- Expired token: return 400 "Reset link is invalid or expired"
- Invalid token: return 400 "Reset link is invalid or expired" (same message)

## BR-05: Protected Route Authorization
- All routes except auth endpoints and public landing are protected
- AuthMiddleware extracts Bearer token from Authorization header
- Missing token: return 401
- Invalid/expired token: return 401
- Valid token: attach `req.user = { id, username, email }` and proceed

## BR-06: Input Sanitization
- All string inputs trimmed of leading/trailing whitespace
- HTML/script content stripped from bio, username fields (XSS prevention)
- Request body size limit: 10KB for JSON, 2MB for multipart (avatar upload only)

## BR-07: Level Derivation
- Level is always computed from xpPoints, never stored independently
- Thresholds: 0→L1, 100→L2, 300→L3, 700→L4, 1500→L5
- Level displayed on profile and dashboard is always derived at read time

## BR-08: Landing Page Rules
- Landing page is fully public (no auth required)
- "Start Studying" CTA → if authenticated: redirect to /dashboard; if not: redirect to /register
- Navbar shows Login/Register links when unauthenticated; shows avatar + logout when authenticated

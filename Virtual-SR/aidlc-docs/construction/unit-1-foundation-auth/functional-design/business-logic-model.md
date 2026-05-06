# Unit 1: Foundation & Auth — Business Logic Model

## Registration Flow
```
Input: { username, email, password }
  → Validate: username format, email format, password length
  → Check: email uniqueness (case-insensitive)
  → Check: username uniqueness (case-insensitive)
  → Hash: bcrypt(password, 12)
  → Persist: INSERT user record
  → Generate: JWT({ sub: userId }, 7d)
  → Return: { user: { id, username, email, xpPoints, level }, token }
```

## Login Flow
```
Input: { email, password }
  → Validate: email format, password present
  → RateLimit: check IP attempt count (5/15min)
  → Lookup: user by email (case-insensitive)
  → Compare: bcrypt.compare(password, user.passwordHash)
  → If fail: increment rate limit counter, return 401
  → If pass: reset rate limit counter
  → Generate: JWT({ sub: userId }, 7d)
  → Return: { user: { id, username, email, xpPoints, level, avatarUrl }, token }
```

## Forgot Password Flow
```
Input: { email }
  → Validate: email format
  → Lookup: user by email (always return 200 regardless of result)
  → If user found:
      → Generate: crypto.randomBytes(32).toString('hex') → rawToken
      → Hash: SHA-256(rawToken) → hashedToken
      → Persist: user.resetToken = hashedToken, user.resetTokenExpires = now + 1h
      → Send: Resend email with URL containing rawToken
  → Return: { message: "If that email exists, a reset link has been sent." }
```

## Reset Password Flow
```
Input: { token, newPassword }
  → Validate: token present, newPassword min 8 chars
  → Hash: SHA-256(token) → hashedToken
  → Lookup: user WHERE resetToken = hashedToken AND resetTokenExpires > now
  → If not found or expired: return 400 "Reset link is invalid or expired"
  → Hash: bcrypt(newPassword, 12)
  → Persist: user.passwordHash = newHash, user.resetToken = null, user.resetTokenExpires = null
  → Return: { message: "Password reset successful." }
```

## JWT Middleware Flow
```
Request arrives at protected route
  → Extract: Authorization header → "Bearer <token>"
  → If missing: return 401
  → Verify: jwt.verify(token, JWT_SECRET) → { sub: userId, exp }
  → If invalid/expired: return 401
  → Lookup: user by userId (lightweight — id, username, email only)
  → Attach: req.user = { id, username, email }
  → next()
```

## Level Computation (pure function)
```
computeLevel(xpPoints: number): XPLevel
  → if xpPoints >= 1500: return { level: 5, name: 'Legend' }
  → if xpPoints >= 700:  return { level: 4, name: 'Master' }
  → if xpPoints >= 300:  return { level: 3, name: 'Scholar' }
  → if xpPoints >= 100:  return { level: 2, name: 'Focused' }
  → return { level: 1, name: 'Beginner' }
```

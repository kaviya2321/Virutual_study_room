# Unit 1: Foundation & Auth — Domain Entities

## Entity: User
```
User {
  id:                 Int (PK, auto-increment)
  username:           String (unique, 3–50 chars, alphanumeric + underscore)
  email:              String (unique, valid email format)
  passwordHash:       String (bcrypt, cost 12)
  bio:                String? (max 500 chars)
  avatarUrl:          String? (Cloudinary URL)
  xpPoints:           Int (default 0, non-negative)
  level:              Int (default 1, 1–5)
  studyStreak:        Int (default 0, non-negative)
  lastStudyDate:      Date? (UTC date of last completed session)
  resetToken:         String? (hashed SHA-256 of raw token)
  resetTokenExpires:  DateTime? (UTC, 1 hour from generation)
  createdAt:          DateTime (auto)
  updatedAt:          DateTime (auto)
}
```

**Invariants**:
- username must be unique (case-insensitive check)
- email must be unique (case-insensitive check)
- xpPoints >= 0 always
- level is derived from xpPoints (1–5), never set directly
- resetToken is stored as SHA-256 hash; raw token sent in email only

---

## Entity: PasswordResetToken (logical — stored on User)
```
PasswordResetToken {
  rawToken:    String (32-byte random hex, sent in email URL)
  hashedToken: String (SHA-256 of rawToken, stored in users.resetToken)
  expiresAt:   DateTime (now + 1 hour)
  userId:      Int (FK users.id)
}
```

**Invariants**:
- Only one active reset token per user at a time (new request overwrites old)
- Token is single-use — invalidated immediately after successful password reset
- Expired tokens are rejected even if hash matches

---

## Value Objects

### Credentials
```
Credentials {
  email:    String (validated email)
  password: String (min 8 chars, validated before hashing)
}
```

### AuthToken
```
AuthToken {
  token:   String (JWT, signed with HS256)
  userId:  Int
  exp:     Int (Unix timestamp, 7 days from issue)
}
```

### XPLevel
```
XPLevel {
  level: 1 | 2 | 3 | 4 | 5
  name:  'Beginner' | 'Focused' | 'Scholar' | 'Master' | 'Legend'
  minXP: 0 | 100 | 300 | 700 | 1500
}
```

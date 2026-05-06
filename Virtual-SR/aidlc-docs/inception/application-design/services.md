# FocusHub — Service Layer Design

## Service Architecture Overview

FocusHub uses a layered service architecture:

```
HTTP Request / Socket Event
        |
   Middleware Layer
   (Auth, Validation, RateLimit, ErrorHandler)
        |
   Controller Layer
   (Route handlers — thin, delegate to services)
        |
   Service Layer
   (Business logic, orchestration)
        |
   Repository Layer
   (Prisma ORM — data access only)
        |
   Database (PlanetScale MySQL)
```

External services (Cloudinary, Resend) are accessed only through dedicated service wrappers, never directly from controllers.

---

## Service Definitions

### AuthService
**Responsibility**: Authentication and credential management
**Orchestrates**: UserRepository, EmailService, JWT utilities
**Key flows**:
- Register: validate uniqueness → hash password → create user → issue JWT
- Login: find user → compare password → check rate limit → issue JWT
- Forgot password: find user → generate reset token → store hashed token → send email via EmailService
- Reset password: validate token → hash new password → update user → invalidate token

---

### RoomService
**Responsibility**: Study room lifecycle management
**Orchestrates**: RoomRepository, RoomMemberRepository
**Key flows**:
- Create room: validate input → hash room password if private → create room record
- Join room: check capacity → validate password if private → add member record
- Leave room: remove member record → emit presence update
- Delete room: verify creator ownership → delete room + cascade members

---

### SessionService
**Responsibility**: Study session recording and analytics aggregation
**Orchestrates**: SessionRepository, GamificationService
**Key flows**:
- Record session: persist session → trigger GamificationService.awardXP → trigger badge/streak checks
- Get dashboard: aggregate daily hours, weekly data, focus score from session records
- Get leaderboard: rank users by total study hours from session aggregates

---

### GamificationService
**Responsibility**: XP, levels, badges, streaks, and dynamic daily challenges
**Orchestrates**: UserRepository, SessionRepository, AchievementRepository, NotificationService
**Key flows**:
- Award XP: increment user.xp_points → check level threshold → trigger level-up notification
- Check badges: query session/streak counts → compare against badge thresholds → insert new achievements
- Update streak: compare last_study_date with today → increment or reset streak
- Generate challenge: query last 7 days session average → compute target → upsert daily challenge record
- Challenge reset: cron job at midnight UTC calls generateDailyChallenge for all active users

---

### CloudinaryService
**Responsibility**: Image upload and management
**Orchestrates**: Cloudinary Node SDK
**Key flows**:
- Upload avatar: receive buffer from multer → upload to Cloudinary folder 'focushub/avatars' → return secure URL
- Delete old avatar: extract publicId from old URL → call Cloudinary destroy

---

### EmailService
**Responsibility**: Transactional email delivery via Resend
**Orchestrates**: Resend Node SDK
**Key flows**:
- Send password reset: compose HTML email with reset link → call Resend API → handle delivery errors gracefully

---

### NotificationService
**Responsibility**: Create and deliver in-app notifications
**Orchestrates**: NotificationRepository, SocketHandler (for real-time delivery)
**Key flows**:
- Create notification: insert notification record → emit Socket.IO event to user's personal room
- Mark read: update is_read flag on notification record(s)

---

## Middleware Services

### AuthMiddleware
**Applied to**: All routes except /api/auth/register, /api/auth/login, /api/auth/forgot-password, /api/auth/reset-password, and public landing routes
**Flow**: Extract Bearer token → verify JWT (signature, expiry, issuer) → attach req.user → call next()

### ValidationMiddleware
**Applied to**: All route handlers via express-validator chains
**Flow**: Run validation rules → collect errors → if errors exist return 422 with field messages → else call next()

### RateLimitMiddleware
**Applied to**: POST /api/auth/login (5 requests per 15 min per IP)
**Applied to**: All API routes (100 requests per 15 min per IP — general limit)

### ErrorHandlerMiddleware
**Applied to**: Global Express error handler (last middleware)
**Flow**: Log error via Winston → return generic 500 message to client (no stack traces in production)

### HelmetMiddleware
**Applied to**: All routes at app level
**Sets**: Content-Security-Policy, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy

---

## Socket.IO Service Architecture

```
Client connects → authenticate via JWT handshake middleware
        |
   SocketHandler registers event listeners per socket
        |
   Room events → RoomRepository (presence tracking)
   Timer events → in-memory timer state per room (Map<roomId, TimerState>)
   Chat events  → ChatRepository (persist) + broadcast to room
   Session complete → SessionService → GamificationService → NotificationService
```

Timer state is held in server memory (Map) for low-latency sync. Timer state is also persisted to rooms.timer_state JSON column for reconnection recovery.

# FocusHub — Units of Work

## Deployment Model
Single monorepo with two deployable services:
- `focushub/client/` → deployed to **Vercel** (free tier)
- `focushub/server/` → deployed to **Render** (free tier)
- Database → **PlanetScale** (free tier)

Units are logical development groupings within this monorepo, not separate deployable services.

---

## Unit 1: Foundation & Auth

**Description**: Project scaffold, database schema, security infrastructure, and complete authentication system. This unit must be completed first — all other units depend on it.

**Scope**:
- Monorepo folder structure (`focushub/client/`, `focushub/server/`)
- Prisma schema with all 7 tables
- Express app setup with Helmet, CORS, rate limiting, Winston logging, global error handler
- JWT authentication (register, login, logout)
- Password hashing with bcrypt (cost 12)
- Forgot password + reset password via Resend
- AuthMiddleware + ValidationMiddleware
- React app scaffold (Vite, Tailwind, React Router)
- AuthContext + SocketContext providers
- PrivateRoute wrapper
- Landing page (Hero, Features, Testimonials, Navbar, Footer)
- Login, Register, ForgotPassword, ResetPassword pages
- Docker Compose for local MySQL dev
- `.env.example` files for client and server

**Backend components**: BE-01 AuthController, BE-09 AuthMiddleware, BE-10 ValidationMiddleware, all middleware, Prisma schema
**Frontend components**: FE-01 AuthModule, FE-02 LandingModule, app scaffold
**Infrastructure**: PlanetScale schema, Docker Compose, Resend

**Build order**: 1st (blocks all other units)

---

## Unit 2: Study Room System

**Description**: Full study room lifecycle — create, browse, join, leave, delete rooms with real-time presence via Socket.IO.

**Scope**:
- Room CRUD REST endpoints
- Password-protected private rooms
- Room search and filter on browse page
- Socket.IO room join/leave with presence broadcasting
- Participant list with online indicators
- Room capacity enforcement
- RoomList page, CreateRoom modal, RoomPage container

**Backend components**: BE-02 RoomController, RoomService, RoomRepository, BE-07 SocketHandler (room events)
**Frontend components**: FE-03 StudyRoomModule
**Dependencies**: Unit 1 (auth, DB schema, Socket.IO setup)

**Build order**: 2nd (can start after Unit 1 foundation is ready)

---

## Unit 3: Pomodoro Timer

**Description**: Synchronized Pomodoro timer shared across all room participants via Socket.IO, with session recording.

**Scope**:
- Server-side timer state management (in-memory Map + DB persistence)
- Socket.IO timer events (start, pause, reset, tick broadcast)
- Focus (25 min) / break (5 min) mode switching
- Session completion recording to study_sessions table
- Circular animated timer UI with progress ring
- Browser notification on session complete
- Timer controls (start/pause/reset)

**Backend components**: BE-07 SocketHandler (timer events), BE-04 SessionController, SessionService, SessionRepository
**Frontend components**: FE-04 PomodoroModule
**Dependencies**: Unit 1 (auth, DB), Unit 2 (room context)

**Build order**: 3rd (requires room infrastructure)

---

## Unit 4: Live Chat

**Description**: Real-time group chat within study rooms with history persistence, typing indicators, and emoji support.

**Scope**:
- Chat message persistence (chat_messages table)
- Last 100 messages loaded on room join
- Socket.IO chat events (message, typing start/stop)
- Typing indicator UI
- Emoji picker integration
- Scrollable chat UI with auto-scroll

**Backend components**: BE-05 ChatController, ChatRepository, BE-07 SocketHandler (chat events)
**Frontend components**: FE-05 ChatModule
**Dependencies**: Unit 1 (auth, DB), Unit 2 (room context)

**Build order**: 3rd (parallel with Unit 3 — both depend on Unit 2)

---

## Unit 5: Dashboard & Gamification

**Description**: Personal productivity dashboard with charts, leaderboards, XP system, achievement badges, study streaks, and dynamic daily challenges.

**Scope**:
- Dashboard stats aggregation (daily hours, weekly data, focus score, streak)
- Chart.js weekly bar chart
- Global leaderboard (top 10 by total study hours)
- Room-based leaderboard
- XP award on session completion (10 XP/session)
- Level system (5 levels with XP thresholds)
- Achievement badges (7 badge types)
- Study streak tracking
- Dynamic daily challenge generation (based on 7-day history)
- Challenge progress tracking + reset at midnight UTC
- Dashboard page with animated stat cards
- Gamification UI (XP bar, level badge, badge grid, challenge card)

**Backend components**: BE-04 SessionController, BE-08 GamificationService, SessionRepository, AchievementRepository, UserRepository
**Frontend components**: FE-06 DashboardModule, FE-08 GamificationModule
**Dependencies**: Unit 1 (auth, DB), Unit 3 (session recording triggers gamification)

**Build order**: 4th (requires session data from Unit 3)

---

## Unit 6: Profile & Media

**Description**: User profile page with Cloudinary avatar upload, profile editing, ambient music player, webcam preview, and notification system.

**Scope**:
- Profile page (avatar, username, bio, stats, achievements, joined rooms)
- Cloudinary avatar upload (multer + Cloudinary SDK)
- Profile edit (username, bio)
- Ambient music player (YouTube IFrame API — Lo-fi, Rain, Nature)
- Local webcam preview (MediaDevices API)
- In-app toast notifications
- Notification center (bell + dropdown + unread badge)
- Notification persistence (notifications table)
- Real-time notification delivery via Socket.IO

**Backend components**: BE-03 UserController, UserService, CloudinaryService, BE-06 NotificationController, NotificationService, NotificationRepository
**Frontend components**: FE-07 ProfileModule, FE-09 MusicModule, FE-10 NotificationModule, FE-11 WebcamModule
**Dependencies**: Unit 1 (auth, DB, Cloudinary config), Unit 5 (achievements displayed on profile)

**Build order**: 4th (parallel with Unit 5)

---

## Build Sequence Summary

```
Unit 1: Foundation & Auth          [MUST COMPLETE FIRST]
        |
Unit 2: Study Room System          [Depends on Unit 1]
        |
   +---------+---------+
   |                   |
Unit 3: Pomodoro    Unit 4: Chat   [Parallel — both depend on Unit 2]
   |
Unit 5: Dashboard &    Unit 6: Profile & Media   [Parallel — Unit 5 needs Unit 3]
        Gamification
```

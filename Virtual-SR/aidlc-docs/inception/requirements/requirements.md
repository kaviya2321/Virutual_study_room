# FocusHub — Requirements Document

## Intent Analysis Summary

- **User Request**: Build a modern full-stack virtual study room platform called "FocusHub"
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: System-wide — full-stack application with frontend, backend, database, real-time features
- **Complexity Estimate**: Complex — multiple subsystems, real-time sync, gamification, auth, chat, media
- **Depth Level**: Comprehensive

---

## Decisions from Clarifying Questions

| # | Topic | Decision |
|---|---|---|
| Q1 | MySQL Hosting | PlanetScale (free tier — serverless MySQL) |
| Q2 | Ambient Music | YouTube IFrame API (free, no audio files needed) |
| Q3 | Webcam Scope | Basic webcam preview via browser MediaDevices API (local only) |
| Q4 | Charts Library | Chart.js with react-chartjs-2 (free, widely used) |
| Q5 | Forgot Password | Resend free tier (100 emails/day free) |
| Q6 | User Avatars | Custom image upload via Cloudinary free tier |
| Q7 | Leaderboard | Both global and room-based leaderboards |
| Q8 | Private Rooms | Password-protected rooms |
| Q9 | Daily Challenges | Dynamic challenges generated based on user history |
| Q10 | Deployment | Local dev + Docker Compose + Vercel/Render cloud deployment guide |
| Q11 | Security Extension | ENABLED — all security rules enforced as blocking constraints |
| Q12 | PBT Extension | DISABLED — property-based testing skipped |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Backend | Node.js + Express.js |
| Database | MySQL via PlanetScale (free tier) |
| ORM | Prisma (free, open-source) |
| Real-time | Socket.IO |
| Authentication | JWT (jsonwebtoken) + bcrypt |
| Email | Resend (free tier — 100 emails/day) |
| Charts | Chart.js + react-chartjs-2 |
| Avatars | Cloudinary free tier (custom image upload) |
| Music | YouTube IFrame API |
| Deployment (FE) | Vercel (free tier) |
| Deployment (BE) | Render (free tier) |
| Containerization | Docker + Docker Compose (local dev) |

---

## Functional Requirements

### FR-01: Authentication System
- FR-01.1: Users can register with username, email, and password
- FR-01.2: Users can log in with email and password; receive a JWT access token
- FR-01.3: Users can log out; JWT is invalidated client-side and session cleared
- FR-01.4: Passwords are hashed using bcrypt (adaptive algorithm, min cost factor 12)
- FR-01.5: Forgot password flow: user enters email, receives a password reset link via Resend (free tier, 100 emails/day)
- FR-01.6: Password reset via tokenized link (token stored in DB, expires in 1 hour)
- FR-01.7: Protected routes redirect unauthenticated users to login
- FR-01.8: JWT tokens expire after 7 days; refresh token mechanism optional
- FR-01.9: Users can update their profile (username, bio)
- FR-01.10: Login endpoint enforces brute-force protection (rate limiting: max 5 attempts per 15 min per IP)

### FR-02: Home / Landing Page
- FR-02.1: Public landing page with hero section, animated study illustration, tagline, and CTA button
- FR-02.2: Features section highlighting key platform capabilities
- FR-02.3: Testimonials section (static/mock data)
- FR-02.4: Productivity statistics section (static/mock data)
- FR-02.5: Footer with navigation links
- FR-02.6: Navbar with links: Home, Features, Study Rooms, Dashboard, About, Login/Register
- FR-02.7: Navbar collapses to hamburger menu on mobile

### FR-03: Study Room System
- FR-03.1: Authenticated users can create a study room with: name, description, capacity (max participants), and visibility (public/private)
- FR-03.2: Private rooms require a password to join
- FR-03.3: Users can browse and search public study rooms
- FR-03.4: Users can join a room (up to its capacity limit)
- FR-03.5: Room displays list of active participants with online indicators
- FR-03.6: Room creator can delete their room
- FR-03.7: Users can leave a room at any time
- FR-03.8: Room shows live participant count and status

### FR-04: Synchronized Pomodoro Timer
- FR-04.1: Each study room has a shared Pomodoro timer synchronized via Socket.IO
- FR-04.2: Timer supports 25-minute focus sessions and 5-minute break sessions
- FR-04.3: Room creator (or any participant) can start, pause, and reset the timer
- FR-04.4: Timer state (running/paused, remaining time, mode) is broadcast to all room participants in real-time
- FR-04.5: Animated circular timer UI with progress ring
- FR-04.6: Browser notification on session completion (if permission granted)
- FR-04.7: Completed Pomodoro sessions are recorded to the user's study session history

### FR-05: Live Group Chat
- FR-05.1: Each study room has a real-time group chat powered by Socket.IO
- FR-05.2: Messages include: sender username, avatar, message text, and timestamp
- FR-05.3: Typing indicators show when other users are composing a message
- FR-05.4: Emoji support in chat messages
- FR-05.5: Chat history is persisted in the database (last 100 messages loaded on join)
- FR-05.6: Scrollable chat UI with auto-scroll to latest message

### FR-06: Dashboard
- FR-06.1: Authenticated users see a personal dashboard with:
  - Daily study hours (today)
  - Weekly productivity bar chart (Chart.js)
  - Study streak (consecutive days with at least one session)
  - Focus score (percentage of Pomodoro sessions completed without interruption)
  - Total completed Pomodoro sessions
  - Global leaderboard (top 10 users by total study hours)
  - Room-based leaderboard (top studiers within each room the user is in)
  - Achievement badges earned
  - Recent activity feed
- FR-06.2: Dashboard data is fetched from the backend REST API
- FR-06.3: Animated stat cards with smooth entrance transitions

### FR-07: Profile Page
- FR-07.1: Users can view their own profile page
- FR-07.2: Profile displays: custom avatar (uploaded via Cloudinary), username, bio, total study hours, achievements, joined rooms, and study statistics
- FR-07.3: Users can upload a profile picture (stored on Cloudinary free tier); falls back to initials avatar if none uploaded
- FR-07.4: Users can edit their username and bio
- FR-07.5: Profile page is accessible via `/profile/:username`

### FR-08: Ambient Music Player
- FR-08.1: Music section embedded in study rooms using YouTube IFrame API
- FR-08.2: Predefined playlist options: Lo-fi Hip Hop, Rain Sounds, Nature Ambience
- FR-08.3: Play/pause controls and volume slider
- FR-08.4: Player state is local to each user (not synchronized across room)

### FR-09: Gamification System
- FR-09.1: Users earn XP points for completing Pomodoro sessions (10 XP per session)
- FR-09.2: XP thresholds define productivity levels (e.g., Beginner → Focused → Scholar → Master)
- FR-09.3: Achievement badges awarded for milestones (e.g., first session, 10 sessions, 7-day streak, 100 hours)
- FR-09.4: Study streak tracked daily; resets if user misses a day
- FR-09.5: Dynamic daily challenges generated based on user history (e.g., if user averaged 2 Pomodoros yesterday, today's challenge targets 3; new users get starter challenges)
- FR-09.6: Challenge generation runs at midnight UTC; logic considers last 7 days of session history
- FR-09.7: Daily challenge progress tracked and reset at midnight UTC
- FR-09.7: XP and level displayed on profile and dashboard

### FR-10: Notifications
- FR-10.1: In-app toast notifications for: room join/leave, Pomodoro completion, achievement unlocked, challenge completed
- FR-10.2: Notifications stored in database and displayed in a notification dropdown
- FR-10.3: Unread notification count badge on navbar icon

### FR-11: Webcam Preview
- FR-11.1: Users can toggle their local webcam on/off within a study room
- FR-11.2: Webcam preview uses browser MediaDevices API (local stream only — not broadcast to others)
- FR-11.3: Camera card shows placeholder when webcam is off

---

## Non-Functional Requirements

### NFR-01: Performance
- NFR-01.1: Page load time under 3 seconds on a standard broadband connection
- NFR-01.2: Socket.IO events delivered within 200ms under normal load
- NFR-01.3: REST API responses under 500ms for standard queries
- NFR-01.4: Frontend bundle optimized via Vite code splitting

### NFR-02: Security (enforced via Security Extension — all rules blocking)
- NFR-02.1: All passwords hashed with bcrypt (min cost 12) — SECURITY-12
- NFR-02.2: JWT tokens validated server-side on every authenticated request — SECURITY-08
- NFR-02.3: All API inputs validated and sanitized using express-validator — SECURITY-05
- NFR-02.4: Parameterized queries via Prisma ORM (no raw SQL concatenation) — SECURITY-05
- NFR-02.5: HTTP security headers set via Helmet.js middleware — SECURITY-04
- NFR-02.6: CORS restricted to allowed origins only — SECURITY-08
- NFR-02.7: Rate limiting on auth endpoints (express-rate-limit) — SECURITY-11, SECURITY-12
- NFR-02.8: Structured logging via Winston (no PII/secrets in logs) — SECURITY-03
- NFR-02.9: Environment variables for all secrets including Resend API key (no hardcoded credentials) — SECURITY-12
- NFR-02.10: Global error handler returning generic error messages to clients — SECURITY-15, SECURITY-09
- NFR-02.11: Dependency lock files committed (package-lock.json) — SECURITY-10
- NFR-02.12: Object-level authorization on all resource endpoints (IDOR prevention) — SECURITY-08

### NFR-03: Scalability
- NFR-03.1: Stateless backend design to support horizontal scaling
- NFR-03.2: Socket.IO rooms scoped per study room ID

### NFR-04: Usability
- NFR-04.1: Fully responsive layout (mobile 320px+, tablet 768px+, desktop 1024px+)
- NFR-04.2: Dark theme throughout with purple-blue gradient accents
- NFR-04.3: Glassmorphism card components with soft glow effects
- NFR-04.4: Smooth CSS/Framer Motion animations on page transitions and interactions
- NFR-04.5: Loading skeletons and empty state illustrations
- NFR-04.6: Toast notifications for user feedback

### NFR-05: Maintainability
- NFR-05.1: Modular React component architecture with reusable components
- NFR-05.2: Modular Express router structure (auth, rooms, users, sessions, chat)
- NFR-05.3: Environment variable support via .env files (dotenv)
- NFR-05.4: Clear README with local setup and deployment instructions

### NFR-06: Deployment
- NFR-06.1: Frontend deployable to Vercel (free tier)
- NFR-06.2: Backend deployable to Render (free tier)
- NFR-06.3: Database hosted on PlanetScale (free tier)
- NFR-06.4: Docker Compose file for local development
- NFR-06.5: All environment variables documented in .env.example files

---

## Database Schema

### Table: users
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| username | VARCHAR(50) UNIQUE NOT NULL | |
| email | VARCHAR(255) UNIQUE NOT NULL | |
| password_hash | VARCHAR(255) NOT NULL | bcrypt |
| bio | TEXT | |
| xp_points | INT DEFAULT 0 | |
| level | INT DEFAULT 1 | |
| study_streak | INT DEFAULT 0 | |
| last_study_date | DATE | |
| reset_token | VARCHAR(255) | password reset |
| reset_token_expires | DATETIME | |
| created_at | DATETIME DEFAULT NOW() | |
| updated_at | DATETIME DEFAULT NOW() | |

### Table: rooms
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| name | VARCHAR(100) NOT NULL | |
| description | TEXT | |
| capacity | INT DEFAULT 10 | |
| is_private | BOOLEAN DEFAULT FALSE | |
| password_hash | VARCHAR(255) | null if public |
| creator_id | INT FK users.id | |
| timer_state | JSON | current timer snapshot |
| created_at | DATETIME DEFAULT NOW() | |

### Table: room_members
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| room_id | INT FK rooms.id | |
| user_id | INT FK users.id | |
| joined_at | DATETIME DEFAULT NOW() | |

### Table: study_sessions
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| user_id | INT FK users.id | |
| room_id | INT FK rooms.id | |
| duration_minutes | INT | |
| session_type | ENUM('focus','break') | |
| completed | BOOLEAN DEFAULT FALSE | |
| started_at | DATETIME | |
| ended_at | DATETIME | |

### Table: chat_messages
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| room_id | INT FK rooms.id | |
| user_id | INT FK users.id | |
| message | TEXT NOT NULL | |
| created_at | DATETIME DEFAULT NOW() | |

### Table: achievements
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| user_id | INT FK users.id | |
| badge_key | VARCHAR(100) NOT NULL | e.g. 'first_session' |
| earned_at | DATETIME DEFAULT NOW() | |

### Table: notifications
| Column | Type | Notes |
|---|---|---|
| id | INT PK AUTO_INCREMENT | |
| user_id | INT FK users.id | |
| type | VARCHAR(50) | |
| message | TEXT | |
| is_read | BOOLEAN DEFAULT FALSE | |
| created_at | DATETIME DEFAULT NOW() | |

---

## API Overview (REST + Socket.IO)

### REST Endpoints
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login, returns JWT
- `POST /api/auth/logout` — Logout
- `POST /api/auth/forgot-password` — Send reset email
- `POST /api/auth/reset-password` — Reset password with token
- `GET /api/users/:username` — Get user profile
- `PUT /api/users/me` — Update own profile
- `GET /api/rooms` — List public rooms (with search/filter)
- `POST /api/rooms` — Create room
- `GET /api/rooms/:id` — Get room details
- `DELETE /api/rooms/:id` — Delete room (creator only)
- `POST /api/rooms/:id/join` — Join room
- `POST /api/rooms/:id/leave` — Leave room
- `GET /api/rooms/:id/messages` — Get last 100 chat messages
- `GET /api/dashboard` — Get dashboard stats for current user
- `GET /api/leaderboard` — Get global top 10 users
- `GET /api/notifications` — Get user notifications
- `PUT /api/notifications/:id/read` — Mark notification as read

### Socket.IO Events
- `join-room` / `leave-room` — Room membership
- `timer:start` / `timer:pause` / `timer:reset` / `timer:tick` — Pomodoro sync
- `chat:message` / `chat:typing` — Live chat
- `room:user-joined` / `room:user-left` — Presence updates
- `session:complete` — Pomodoro session completed

---

## Project Folder Structure

```
focushub/
├── client/                    # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── rooms/
│   │   │   ├── timer/
│   │   │   ├── chat/
│   │   │   ├── music/
│   │   │   └── ui/            # Generic: Button, Card, Modal, Toast
│   │   ├── pages/             # Route-level page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # React Context (Auth, Socket)
│   │   ├── services/          # API call functions (axios)
│   │   ├── utils/
│   │   └── App.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                    # Node.js + Express backend
│   ├── src/
│   │   ├── config/            # DB, env, logger config
│   │   ├── controllers/       # Route handler logic
│   │   ├── middleware/        # auth, validation, error, rateLimiter
│   │   ├── routes/            # Express routers
│   │   ├── services/          # Business logic
│   │   ├── socket/            # Socket.IO event handlers
│   │   ├── utils/             # Helpers (jwt, email, gamification)
│   │   └── app.js             # Express app setup
│   ├── prisma/
│   │   └── schema.prisma      # Prisma schema
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml         # Local dev with MySQL
└── README.md
```

---

## Constraints
- All technologies must be free and open-source
- No paid APIs, premium services, or subscription tools
- Must run locally without cost for a college student
- Deployment must use free-tier platforms only (Vercel, Render, PlanetScale)

# FocusHub — Component Definitions

## Frontend Components (React + Vite)

---

### FE-01: AuthModule
**Purpose**: Handles all authentication UI and state
**Responsibilities**:
- Render Register, Login, ForgotPassword, ResetPassword pages
- Manage JWT token storage (localStorage)
- Provide AuthContext to the entire app
- Guard protected routes via PrivateRoute wrapper
**Interfaces**: Consumes AuthService; provides useAuth() hook

---

### FE-02: LandingModule
**Purpose**: Public-facing marketing and navigation
**Responsibilities**:
- Render Hero, Features, Testimonials, Stats, Footer sections
- Render responsive Navbar with auth-aware links
- Provide entry point CTA to registration
**Interfaces**: Reads AuthContext for navbar state

---

### FE-03: StudyRoomModule
**Purpose**: Study room browsing, creation, and room experience
**Responsibilities**:
- Render RoomList page with search/filter
- Render CreateRoom modal/form
- Render RoomPage (the in-room experience container)
- Manage room join/leave flows including password prompt for private rooms
- Display active participant list with online indicators
**Interfaces**: Consumes RoomService, SocketContext; emits/listens to room Socket.IO events

---

### FE-04: PomodoroModule
**Purpose**: Synchronized Pomodoro timer UI
**Responsibilities**:
- Render circular animated timer with progress ring
- Display focus/break mode and remaining time
- Provide start/pause/reset controls
- Receive timer state updates via Socket.IO
- Trigger session-complete browser notification
**Interfaces**: Consumes SocketContext for timer sync; calls SessionService on completion

---

### FE-05: ChatModule
**Purpose**: Real-time group chat within a study room
**Responsibilities**:
- Render scrollable chat message list
- Render message input with emoji picker
- Display typing indicators
- Load chat history on room join
**Interfaces**: Consumes SocketContext for real-time events; calls ChatService for history

---

### FE-06: DashboardModule
**Purpose**: Personal productivity dashboard
**Responsibilities**:
- Render stat cards (daily hours, streak, focus score, Pomodoros)
- Render weekly bar chart via Chart.js
- Render global and room-based leaderboards
- Render achievement badges grid
- Render recent activity feed
**Interfaces**: Consumes DashboardService, LeaderboardService

---

### FE-07: ProfileModule
**Purpose**: User profile view and editing
**Responsibilities**:
- Render profile page with avatar, stats, achievements, joined rooms
- Handle avatar upload to Cloudinary via ProfileService
- Render edit form for username and bio
**Interfaces**: Consumes ProfileService, UserService

---

### FE-08: GamificationModule
**Purpose**: XP, levels, badges, streaks, and daily challenges UI
**Responsibilities**:
- Render XP progress bar and level badge on dashboard/profile
- Render achievement badge collection
- Render daily challenge card with progress
- Trigger level-up animation on XP threshold
**Interfaces**: Consumes GamificationService; reads from DashboardModule data

---

### FE-09: MusicModule
**Purpose**: Ambient music player using YouTube IFrame API
**Responsibilities**:
- Render playlist selector (Lo-fi, Rain, Nature)
- Embed YouTube IFrame player
- Provide play/pause and volume controls
- Manage local player state (not synced across room)
**Interfaces**: Uses YouTube IFrame API directly (no backend dependency)

---

### FE-10: NotificationModule
**Purpose**: In-app toast notifications and notification center
**Responsibilities**:
- Render toast notifications for key events
- Render notification bell with unread badge count
- Render notification dropdown with history
- Mark notifications as read on dropdown open
**Interfaces**: Consumes NotificationService; listens to SocketContext for real-time events

---

### FE-11: WebcamModule
**Purpose**: Local webcam preview within study room
**Responsibilities**:
- Request camera permission via MediaDevices API
- Render local webcam feed in a card
- Toggle camera on/off
- Show placeholder when camera is off or permission denied
**Interfaces**: Uses browser MediaDevices API directly (no backend dependency)

---

## Backend Components (Node.js + Express)

---

### BE-01: AuthController
**Purpose**: Handles authentication HTTP endpoints
**Responsibilities**:
- Process register, login, logout requests
- Issue and validate JWT tokens
- Handle forgot-password and reset-password flows via Resend
- Apply rate limiting on login endpoint
**Interfaces**: Uses AuthService, UserRepository, EmailService

---

### BE-02: RoomController
**Purpose**: Handles study room CRUD HTTP endpoints
**Responsibilities**:
- Process create, read, update, delete room requests
- Enforce capacity limits and password validation for private rooms
- Authorize room deletion to creator only
**Interfaces**: Uses RoomService, RoomRepository

---

### BE-03: UserController
**Purpose**: Handles user profile HTTP endpoints
**Responsibilities**:
- Process get profile, update profile requests
- Handle avatar upload via Cloudinary
- Enforce object-level authorization (users can only edit own profile)
**Interfaces**: Uses UserService, UserRepository, CloudinaryService

---

### BE-04: SessionController
**Purpose**: Handles study session recording and dashboard data
**Responsibilities**:
- Record completed Pomodoro sessions
- Aggregate dashboard statistics (daily hours, weekly chart data, streak, focus score)
- Serve leaderboard data (global and room-based)
**Interfaces**: Uses SessionService, SessionRepository

---

### BE-05: ChatController
**Purpose**: Handles chat message persistence
**Responsibilities**:
- Fetch last 100 messages for a room
- Persist new chat messages (also handled via Socket.IO handler)
**Interfaces**: Uses ChatRepository

---

### BE-06: NotificationController
**Purpose**: Handles notification retrieval and read status
**Responsibilities**:
- Fetch user notifications
- Mark notifications as read
**Interfaces**: Uses NotificationRepository

---

### BE-07: SocketHandler
**Purpose**: Manages all Socket.IO real-time events
**Responsibilities**:
- Handle room join/leave events and broadcast presence updates
- Manage synchronized Pomodoro timer state per room
- Relay chat messages and typing indicators
- Emit session-complete events and trigger gamification updates
- Emit notification events to connected users
**Interfaces**: Uses RoomRepository, ChatRepository, SessionService, GamificationService, NotificationService

---

### BE-08: GamificationService
**Purpose**: Business logic for XP, levels, badges, streaks, and dynamic challenges
**Responsibilities**:
- Award XP on session completion
- Evaluate and trigger level-up
- Check and award achievement badges
- Update study streak
- Generate dynamic daily challenges based on 7-day history
- Reset daily challenges at midnight UTC
**Interfaces**: Uses UserRepository, SessionRepository, AchievementRepository

---

### BE-09: AuthMiddleware
**Purpose**: JWT validation middleware applied to all protected routes
**Responsibilities**:
- Validate JWT signature, expiration, audience, and issuer on every request
- Attach decoded user payload to req.user
- Return 401 for invalid/expired tokens
**Interfaces**: Used by all protected route handlers

---

### BE-10: ValidationMiddleware
**Purpose**: Input validation and sanitization for all API endpoints
**Responsibilities**:
- Validate request body, params, and query using express-validator
- Enforce type, length, and format constraints
- Sanitize HTML/script content to prevent XSS
- Return 422 with field-level error messages on validation failure
**Interfaces**: Applied as middleware on all route handlers

---

## Infrastructure Components

---

### INFRA-01: PlanetScale (MySQL)
**Purpose**: Primary relational database
**Responsibilities**: Persist all application data (users, rooms, sessions, chat, achievements, notifications)
**Interfaces**: Accessed via Prisma ORM from backend services

---

### INFRA-02: Cloudinary
**Purpose**: Image storage and delivery for user avatars
**Responsibilities**: Accept image uploads, store, transform, and serve avatar URLs
**Interfaces**: Called from BE-03 UserController via Cloudinary Node SDK

---

### INFRA-03: Resend
**Purpose**: Transactional email delivery
**Responsibilities**: Send password reset emails (100/day free tier)
**Interfaces**: Called from BE-01 AuthController via Resend Node SDK

---

### INFRA-04: YouTube IFrame API
**Purpose**: Ambient music streaming
**Responsibilities**: Embed and control YouTube playlist playback in the browser
**Interfaces**: Used directly by FE-09 MusicModule (client-side only)

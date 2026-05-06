# FocusHub — Component Dependencies

## Dependency Matrix

| Component | Depends On | Communication Pattern |
|---|---|---|
| FE AuthModule | AuthService, AuthContext | HTTP REST + React Context |
| FE LandingModule | AuthContext | React Context read |
| FE StudyRoomModule | RoomService, SocketContext | HTTP REST + Socket.IO |
| FE PomodoroModule | SocketContext, SessionService | Socket.IO events + HTTP |
| FE ChatModule | SocketContext, ChatService | Socket.IO events + HTTP |
| FE DashboardModule | DashboardService, LeaderboardService | HTTP REST |
| FE ProfileModule | ProfileService, UserService | HTTP REST |
| FE GamificationModule | GamificationService | HTTP REST |
| FE MusicModule | YouTube IFrame API | Browser API (no backend) |
| FE NotificationModule | NotificationService, SocketContext | HTTP REST + Socket.IO |
| FE WebcamModule | MediaDevices API | Browser API (no backend) |
| BE AuthController | AuthService, UserRepository, EmailService | Internal function calls |
| BE RoomController | RoomService, RoomRepository | Internal function calls |
| BE UserController | UserService, UserRepository, CloudinaryService | Internal function calls |
| BE SessionController | SessionService, SessionRepository | Internal function calls |
| BE ChatController | ChatRepository | Internal function calls |
| BE NotificationController | NotificationRepository | Internal function calls |
| BE SocketHandler | RoomRepository, ChatRepository, SessionService, GamificationService, NotificationService | Internal function calls + Socket.IO emit |
| BE GamificationService | UserRepository, SessionRepository, AchievementRepository, NotificationService | Internal function calls |
| BE SessionService | SessionRepository, GamificationService | Internal function calls |
| BE AuthService | UserRepository, EmailService | Internal function calls |
| BE EmailService | Resend SDK | External HTTP API |
| BE CloudinaryService | Cloudinary SDK | External HTTP API |

---

## Data Flow Diagrams

### Authentication Flow
```
Client → POST /api/auth/login
       → ValidationMiddleware (validate email/password)
       → RateLimitMiddleware (5 req/15min)
       → AuthController.login()
       → AuthService.comparePassword()
       → UserRepository.findByEmail()
       → AuthService.generateToken()
       → Response: { token, user }
```

### Join Room + Real-time Flow
```
Client → POST /api/rooms/:id/join
       → AuthMiddleware → RoomController.joinRoom()
       → RoomService.validatePassword() + RoomService.addMember()
       → Response: { room }

Client → Socket.IO emit('join-room', { roomId })
       → SocketHandler.onJoinRoom()
       → socket.join(roomId)
       → RoomRepository.getParticipants()
       → io.to(roomId).emit('room:user-joined', { user, participants })
```

### Pomodoro Session Complete Flow
```
Server timer interval → timeLeft reaches 0
       → SocketHandler.onSessionComplete({ roomId, userId })
       → SessionService.recordSession()
       → GamificationService.awardXP(userId, 10)
       → GamificationService.checkLevelUp(userId)
       → GamificationService.checkAndAwardBadges(userId)
       → GamificationService.updateStreak(userId)
       → GamificationService.evaluateChallengeProgress(userId)
       → NotificationService.create(userId, 'session_complete')
       → io.to(userId).emit('notification', { ... })
       → io.to(roomId).emit('session:complete', { mode: 'break' })
```

### Avatar Upload Flow
```
Client → POST /api/users/me/avatar (multipart/form-data)
       → AuthMiddleware → multer (memory storage, 2MB limit)
       → UserController.uploadAvatar()
       → CloudinaryService.uploadImage(buffer, 'focushub/avatars')
       → CloudinaryService.deleteImage(oldPublicId) [if exists]
       → UserRepository.updateAvatar(userId, newUrl)
       → Response: { avatarUrl }
```

---

## Frontend Context Architecture

```
App
├── AuthProvider (AuthContext)        — user, token, login/logout
│   └── SocketProvider (SocketContext) — socket instance, connected state
│       └── Router
│           ├── PublicRoutes (Landing, Login, Register)
│           └── PrivateRoutes (Dashboard, Rooms, Profile)
│               └── NotificationProvider (NotificationContext)
```

---

## Backend Module Structure

```
server/src/
├── config/
│   ├── database.js      (Prisma client singleton)
│   ├── cloudinary.js    (Cloudinary SDK init)
│   ├── resend.js        (Resend SDK init)
│   └── logger.js        (Winston logger)
├── middleware/
│   ├── auth.js          (JWT validation)
│   ├── validate.js      (express-validator runner)
│   ├── rateLimiter.js   (express-rate-limit configs)
│   └── errorHandler.js  (global error handler)
├── routes/
│   ├── auth.routes.js
│   ├── rooms.routes.js
│   ├── users.routes.js
│   ├── sessions.routes.js
│   ├── chat.routes.js
│   └── notifications.routes.js
├── controllers/         (thin — delegate to services)
├── services/            (business logic)
├── repositories/        (Prisma data access)
└── socket/
    ├── index.js         (Socket.IO setup + auth middleware)
    ├── roomHandlers.js
    ├── timerHandlers.js
    ├── chatHandlers.js
    └── sessionHandlers.js
```

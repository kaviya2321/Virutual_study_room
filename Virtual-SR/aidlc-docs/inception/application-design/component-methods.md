# FocusHub — Component Methods

> Note: Method signatures define interfaces only. Detailed business logic is defined in Functional Design (Construction phase).

---

## Frontend Services (API Layer)

### AuthService
```js
register(username, email, password): Promise<{ user, token }>
login(email, password): Promise<{ user, token }>
logout(): void
forgotPassword(email): Promise<void>
resetPassword(token, newPassword): Promise<void>
getMe(): Promise<User>
```

### RoomService
```js
getRooms(search?, page?): Promise<Room[]>
getRoom(roomId): Promise<Room>
createRoom(name, description, capacity, isPrivate, password?): Promise<Room>
joinRoom(roomId, password?): Promise<void>
leaveRoom(roomId): Promise<void>
deleteRoom(roomId): Promise<void>
getRoomLeaderboard(roomId): Promise<LeaderboardEntry[]>
```

### SessionService
```js
recordSession(roomId, durationMinutes, sessionType, completed): Promise<Session>
getDashboardStats(): Promise<DashboardStats>
getWeeklyData(): Promise<WeeklyData[]>
```

### ChatService
```js
getMessages(roomId, limit?): Promise<ChatMessage[]>
```

### ProfileService
```js
getProfile(username): Promise<UserProfile>
updateProfile(username, bio): Promise<User>
uploadAvatar(file): Promise<{ avatarUrl }>
```

### LeaderboardService
```js
getGlobalLeaderboard(): Promise<LeaderboardEntry[]>
```

### NotificationService
```js
getNotifications(): Promise<Notification[]>
markAsRead(notificationId): Promise<void>
markAllAsRead(): Promise<void>
```

### GamificationService (frontend read-only)
```js
getChallenges(): Promise<DailyChallenge[]>
getAchievements(userId): Promise<Achievement[]>
```

---

## Frontend Hooks

### useAuth()
```js
returns: { user, token, login, logout, register, isAuthenticated }
```

### useSocket()
```js
returns: { socket, connected }
```

### useRoom(roomId)
```js
returns: { room, participants, loading, error }
```

### useTimer(roomId)
```js
returns: { timeLeft, mode, isRunning, start, pause, reset }
```

### useChat(roomId)
```js
returns: { messages, sendMessage, typingUsers }
```

### useNotifications()
```js
returns: { notifications, unreadCount, markRead }
```

---

## Backend Controllers

### AuthController
```js
POST /api/auth/register     → register(req, res)
POST /api/auth/login        → login(req, res)
POST /api/auth/logout       → logout(req, res)
POST /api/auth/forgot-password → forgotPassword(req, res)
POST /api/auth/reset-password  → resetPassword(req, res)
GET  /api/auth/me           → getMe(req, res)
```

### RoomController
```js
GET    /api/rooms           → listRooms(req, res)
POST   /api/rooms           → createRoom(req, res)
GET    /api/rooms/:id       → getRoom(req, res)
DELETE /api/rooms/:id       → deleteRoom(req, res)   [creator only]
POST   /api/rooms/:id/join  → joinRoom(req, res)
POST   /api/rooms/:id/leave → leaveRoom(req, res)
GET    /api/rooms/:id/leaderboard → getRoomLeaderboard(req, res)
```

### UserController
```js
GET  /api/users/:username   → getProfile(req, res)
PUT  /api/users/me          → updateProfile(req, res)
POST /api/users/me/avatar   → uploadAvatar(req, res)
```

### SessionController
```js
POST /api/sessions          → recordSession(req, res)
GET  /api/dashboard         → getDashboard(req, res)
GET  /api/leaderboard       → getGlobalLeaderboard(req, res)
```

### ChatController
```js
GET /api/rooms/:id/messages → getMessages(req, res)
```

### NotificationController
```js
GET /api/notifications              → getNotifications(req, res)
PUT /api/notifications/:id/read     → markRead(req, res)
PUT /api/notifications/read-all     → markAllRead(req, res)
```

---

## Backend Services

### AuthService
```js
hashPassword(password): Promise<string>
comparePassword(plain, hash): Promise<boolean>
generateToken(userId): string
verifyToken(token): DecodedToken
generateResetToken(): string
sendResetEmail(email, resetUrl): Promise<void>
```

### RoomService
```js
createRoom(creatorId, data): Promise<Room>
validateRoomPassword(roomId, password): Promise<boolean>
addMember(roomId, userId): Promise<void>
removeMember(roomId, userId): Promise<void>
isAtCapacity(roomId): Promise<boolean>
```

### SessionService
```js
recordSession(userId, roomId, durationMinutes, type, completed): Promise<Session>
getDailyHours(userId): Promise<number>
getWeeklyData(userId): Promise<WeeklyData[]>
getFocusScore(userId): Promise<number>
```

### GamificationService
```js
awardXP(userId, amount): Promise<void>
checkLevelUp(userId): Promise<boolean>
checkAndAwardBadges(userId): Promise<Badge[]>
updateStreak(userId): Promise<number>
generateDailyChallenge(userId): Promise<DailyChallenge>
evaluateChallengeProgress(userId): Promise<void>
```

### CloudinaryService
```js
uploadImage(fileBuffer, folder): Promise<{ url, publicId }>
deleteImage(publicId): Promise<void>
```

### EmailService
```js
sendPasswordReset(toEmail, resetUrl): Promise<void>
```

---

## Socket.IO Event Handlers (SocketHandler)

```js
// Room presence
onJoinRoom(socket, { roomId, userId }): void
onLeaveRoom(socket, { roomId, userId }): void

// Timer
onTimerStart(socket, { roomId }): void
onTimerPause(socket, { roomId }): void
onTimerReset(socket, { roomId }): void
onTimerTick(roomId): void          // server-side interval broadcast

// Chat
onChatMessage(socket, { roomId, message }): void
onTypingStart(socket, { roomId }): void
onTypingStop(socket, { roomId }): void

// Session
onSessionComplete(socket, { roomId, userId }): void
```

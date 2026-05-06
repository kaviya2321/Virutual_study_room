# Integration Test Instructions — FocusHub

## Purpose
Test interactions between units to ensure the full system works end-to-end.

## Setup

```bash
# Start local environment (server + DB must be running)
cd focushub
docker-compose up -d          # MySQL
cd server && npm run dev &     # Backend on :5000
cd ../client && npm run dev &  # Frontend on :5173
```

## Scenario 1: Auth → Study Room Flow

**Tests**: Unit 1 → Unit 2 integration

**Steps**:
1. Register a new user via `POST /api/auth/register`
2. Login and receive JWT token
3. Create a study room via `POST /api/rooms` with the JWT
4. Verify room appears in `GET /api/rooms`
5. Join the room via `POST /api/rooms/:id/join`
6. Verify member count increments

**Using curl**:
```bash
# Register
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@test.com","password":"password123"}' \
  | jq -r '.token')

# Create room
ROOM_ID=$(curl -s -X POST http://localhost:5000/api/rooms \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Room","capacity":10}' \
  | jq -r '.room.id')

# Verify room exists
curl -s http://localhost:5000/api/rooms \
  -H "Authorization: Bearer $TOKEN" | jq '.rooms | length'
# Expected: >= 1
```

## Scenario 2: Pomodoro → Gamification Flow

**Tests**: Unit 3 → Unit 5 integration

**Steps**:
1. Login as a user
2. Connect to Socket.IO with JWT
3. Join a room socket
4. Emit `timer:start`
5. Wait for `timer:complete` (or manually trigger by setting short duration in test)
6. Verify `GET /api/dashboard` shows incremented Pomodoro count and XP

**Using Socket.IO client test**:
```js
// integration-tests/timer-gamification.test.js
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', { auth: { token: JWT_TOKEN } });

socket.emit('join-room', { roomId: ROOM_ID });
socket.emit('timer:start', { roomId: ROOM_ID });

socket.on('timer:complete', async ({ completedMode }) => {
  if (completedMode === 'focus') {
    // Wait for DB write
    await new Promise(r => setTimeout(r, 500));
    const res = await fetch('/api/dashboard', { headers: { Authorization: `Bearer ${JWT_TOKEN}` } });
    const data = await res.json();
    console.assert(data.stats.completedPomodoros >= 1, 'Pomodoro count should increment');
    console.assert(data.stats.xpPoints >= 10, 'XP should be awarded');
  }
});
```

## Scenario 3: Chat → Persistence Flow

**Tests**: Unit 4 integration

**Steps**:
1. User A and User B both join the same room
2. User A sends a chat message via Socket.IO
3. Verify User B receives the message in real-time
4. User C joins the room later
5. Verify User C sees the message in `GET /api/rooms/:id/messages`

## Scenario 4: Avatar Upload → Profile Display

**Tests**: Unit 6 integration

**Steps**:
1. Login as a user
2. Upload an avatar image via `POST /api/users/me/avatar`
3. Verify `GET /api/users/:username` returns the new `avatarUrl`
4. Verify the URL is a valid Cloudinary URL

```bash
curl -X POST http://localhost:5000/api/users/me/avatar \
  -H "Authorization: Bearer $TOKEN" \
  -F "avatar=@/path/to/test-image.jpg"
# Expected: { "avatarUrl": "https://res.cloudinary.com/..." }
```

## Scenario 5: Notification Delivery

**Tests**: Unit 6 notification integration

**Steps**:
1. Connect to Socket.IO
2. Complete a Pomodoro session (timer:complete)
3. Verify `notification` Socket.IO event received
4. Verify `GET /api/notifications` returns the notification

## Cleanup

```bash
# Stop background processes
kill %1 %2
docker-compose down
```

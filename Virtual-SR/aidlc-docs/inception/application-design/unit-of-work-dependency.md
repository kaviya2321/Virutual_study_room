# FocusHub — Unit of Work Dependencies

## Dependency Matrix

| Unit | Depends On | Reason |
|---|---|---|
| Unit 1: Foundation & Auth | None | Base layer — no dependencies |
| Unit 2: Study Room System | Unit 1 | Requires auth middleware, DB schema, Socket.IO setup |
| Unit 3: Pomodoro Timer | Unit 1, Unit 2 | Requires room context, session table, auth |
| Unit 4: Live Chat | Unit 1, Unit 2 | Requires room context, chat_messages table, auth |
| Unit 5: Dashboard & Gamification | Unit 1, Unit 3 | Requires session data for stats and XP triggers |
| Unit 6: Profile & Media | Unit 1, Unit 5 | Requires auth, achievements data for profile display |

## Shared Infrastructure (all units depend on)
- Prisma client (Unit 1 sets up)
- Winston logger (Unit 1 sets up)
- AuthMiddleware (Unit 1 sets up)
- ValidationMiddleware (Unit 1 sets up)
- ErrorHandler (Unit 1 sets up)
- Socket.IO server instance (Unit 1 sets up)

## Inter-Unit Communication Points

| From | To | Interface |
|---|---|---|
| Unit 3 (session complete) | Unit 5 (gamification) | SessionService calls GamificationService.awardXP() |
| Unit 3 (session complete) | Unit 6 (notifications) | GamificationService calls NotificationService.create() |
| Unit 5 (achievements) | Unit 6 (profile) | Profile reads achievements via UserRepository |
| Unit 2 (room join/leave) | Unit 6 (notifications) | SocketHandler emits notification events |

## Parallel Development Opportunities

```
Phase 1 (sequential):
  Unit 1 → Unit 2

Phase 2 (parallel after Unit 2):
  Unit 3 (Pomodoro) || Unit 4 (Chat)

Phase 3 (parallel after Unit 3):
  Unit 5 (Dashboard/Gamification) || Unit 6 (Profile/Media)
```

## Critical Path
Unit 1 → Unit 2 → Unit 3 → Unit 5 (longest chain — 4 units deep)

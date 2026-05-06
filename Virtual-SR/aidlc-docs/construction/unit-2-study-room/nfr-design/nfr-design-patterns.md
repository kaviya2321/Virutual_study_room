# Unit 2: Study Room System — NFR Design Patterns

## Socket.IO Room Namespace Pattern
Each study room maps to a Socket.IO room: `room:{roomId}`.
Server maintains `onlineRooms: Map<roomId, Set<userId>>` for fast presence tracking.

```
socket.join(`room:${roomId}`)
io.to(`room:${roomId}`).emit('room:user-joined', { participants })
```

## Server-Side Capacity Enforcement (SECURITY-08)
Capacity check happens inside a Prisma transaction to prevent race conditions:
```
BEGIN TRANSACTION
  count = SELECT COUNT(*) FROM room_members WHERE roomId = ?
  IF count >= capacity THEN ROLLBACK + 403
  INSERT INTO room_members ...
COMMIT
```

## Password Never Returned Pattern (SECURITY-08)
Room queries always use Prisma `select` to explicitly exclude `passwordHash`:
```js
select: { id, name, description, capacity, isPrivate, creatorId, createdAt, timerState }
// passwordHash intentionally omitted
```

## Debounced Search Pattern (client)
```
useEffect(() => {
  const timer = setTimeout(() => fetchRooms(search), 300)
  return () => clearTimeout(timer)
}, [search])
```

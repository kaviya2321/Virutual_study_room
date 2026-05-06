# Unit 2: Study Room System — Domain Entities

## Entity: Room
```
Room {
  id:           Int (PK)
  name:         String (1–100 chars)
  description:  String? (max 500 chars)
  capacity:     Int (1–50, default 10)
  isPrivate:    Boolean (default false)
  passwordHash: String? (bcrypt, only when isPrivate=true)
  timerState:   JSON? (current timer snapshot for reconnection)
  creatorId:    Int (FK users.id)
  createdAt:    DateTime
}
```
**Invariants**:
- name is required and non-empty
- capacity must be 1–50
- passwordHash must be set when isPrivate=true
- Only creator can delete the room

## Entity: RoomMember
```
RoomMember {
  id:       Int (PK)
  roomId:   Int (FK rooms.id, cascade delete)
  userId:   Int (FK users.id, cascade delete)
  joinedAt: DateTime
}
```
**Invariants**:
- (roomId, userId) is unique — a user can only be in a room once
- Count of members for a room must not exceed room.capacity

## Value Objects

### RoomSummary (list view)
```
RoomSummary {
  id, name, description, capacity,
  isPrivate, creatorId, createdAt,
  memberCount: Int  (computed)
}
```

### RoomDetail (room page)
```
RoomDetail {
  ...RoomSummary,
  members: ParticipantInfo[]
}
```

### ParticipantInfo
```
ParticipantInfo {
  id, username, avatarUrl, level
}
```

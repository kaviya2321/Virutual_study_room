# Unit 2: Study Room System — Business Rules

## BR-01: Create Room
- name: 1–100 chars, required
- description: optional, max 500 chars
- capacity: 1–50, default 10
- isPrivate: boolean, default false
- If isPrivate=true: password required (min 4 chars), hash with bcrypt cost 10
- Creator is automatically added as first member on creation
- Return full room detail with creator as participant

## BR-02: Join Room
- Room must exist
- User must not already be a member (idempotent check)
- Room must not be at capacity (memberCount < capacity)
- If isPrivate=true: password required, must match stored hash
- Wrong password → 401 "Incorrect room password"
- At capacity → 403 "Room is full"
- On success: insert RoomMember record, emit Socket.IO presence event

## BR-03: Leave Room
- User must be a member of the room
- Remove RoomMember record
- Emit Socket.IO presence event to remaining members
- If last member leaves: room persists (not auto-deleted)

## BR-04: Delete Room
- Only the room creator can delete
- Non-creator attempt → 403 "Forbidden"
- On delete: cascade removes all RoomMember records
- Emit Socket.IO room-deleted event to all members in room

## BR-05: List Rooms
- Return only public rooms by default
- Support search by name (case-insensitive LIKE)
- Include memberCount per room
- Paginate: default 20 per page, max 50
- Sort by memberCount DESC (most active first)

## BR-06: Get Room Detail
- Return room with current member list
- Object-level auth: private room details (password hash) never returned to client
- Any authenticated user can view public room details
- Private room details only returned after successful join

## BR-07: Room Capacity Display
- Room marked "Full" when memberCount >= capacity
- Join button disabled client-side when full
- Server enforces capacity check independently (SECURITY-08)

## BR-08: Socket.IO Presence
- On join: socket joins Socket.IO room `room:{roomId}`
- Broadcast `room:user-joined` with updated participant list to all in room
- On leave/disconnect: remove from room, broadcast `room:user-left`
- Track online members in server-side Map for fast lookup

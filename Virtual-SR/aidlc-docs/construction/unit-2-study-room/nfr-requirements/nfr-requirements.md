# Unit 2: Study Room System — NFR Requirements

## Performance
- Room list loads within 500ms (indexed queries on rooms table)
- Socket.IO presence events delivered within 200ms
- Room search debounced 300ms client-side to reduce API calls

## Security (Security Extension)
- SECURITY-05: All room inputs validated (name length, capacity range, password min length)
- SECURITY-08: Object-level auth — only creator can delete room; capacity/password enforced server-side
- SECURITY-08: Private room password hash never returned in API responses
- SECURITY-05: Room password validated server-side independently of client state
- SECURITY-08: Socket.IO join-room event validates JWT auth before allowing room entry

## Scalability
- Room member tracking uses server-side Map (in-memory) for fast Socket.IO lookups
- DB queries use indexed columns (roomId, userId on room_members)

## Usability
- Real-time participant list updates without page refresh
- Search filters rooms in real-time with debounce
- Empty state shown when no rooms match search
- Loading skeleton shown while rooms fetch

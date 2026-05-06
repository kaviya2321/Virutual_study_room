# Unit 2: Study Room System — Frontend Components

## Component Hierarchy

```
StudyRoomsPage
├── RoomSearchBar
├── CreateRoomModal
│   └── CreateRoomForm
└── RoomList
    └── RoomCard (×N)
        └── JoinRoomModal (password prompt for private rooms)

RoomPage  (/rooms/:id)
├── RoomHeader (name, description, participant count, leave button)
├── ParticipantList
│   └── ParticipantCard (×N)
├── RoomContent (tab layout)
│   ├── TimerTab → PomodoroTimer (Unit 3 stub)
│   ├── ChatTab  → LiveChat (Unit 4 stub)
│   └── MusicTab → MusicPlayer (Unit 6 stub)
└── WebcamPreview (Unit 6 stub)
```

## Component Specs

### StudyRoomsPage
**State**: `{ rooms, loading, search, page }`
**On mount**: fetch GET /api/rooms
**Search**: debounced 300ms, re-fetches with ?search=

### RoomCard
**Props**: `{ room: RoomSummary }`
**Shows**: name, description, capacity bar, member count, private badge, Join button
**Join button**: disabled + "Full" label when memberCount >= capacity

### CreateRoomModal
**State**: `{ open }`
**Form fields**: name, description, capacity (1–50), isPrivate toggle, password (conditional)
**On submit**: POST /api/rooms → on success navigate to /rooms/:id

### JoinRoomModal
**Props**: `{ room, onJoin }`
**Shows**: password input for private rooms
**On submit**: POST /api/rooms/:id/join → on success navigate to /rooms/:id

### RoomPage
**Reads**: roomId from URL params
**On mount**: GET /api/rooms/:id, then emit `join-room` via Socket.IO
**On unmount**: emit `leave-room`, disconnect from room socket namespace
**State**: `{ room, participants, activeTab }`

### ParticipantList
**Props**: `{ participants: ParticipantInfo[] }`
**Shows**: avatar, username, online indicator dot, level badge

### RoomHeader
**Props**: `{ room, onLeave }`
**Shows**: room name, description, participant count / capacity, Leave button
**Delete button**: only shown to room creator

## API Integration Points
| Component | Endpoint | Method |
|---|---|---|
| StudyRoomsPage | /api/rooms | GET |
| CreateRoomForm | /api/rooms | POST |
| JoinRoomModal | /api/rooms/:id/join | POST |
| RoomPage (init) | /api/rooms/:id | GET |
| RoomHeader (leave) | /api/rooms/:id/leave | POST |
| RoomHeader (delete) | /api/rooms/:id | DELETE |

## Socket.IO Events (client)
| Emit | On |
|---|---|
| `join-room` | `room:user-joined` |
| `leave-room` | `room:user-left` |
| — | `room:deleted` |

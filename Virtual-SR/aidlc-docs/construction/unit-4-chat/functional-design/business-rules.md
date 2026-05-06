# Unit 4: Live Chat — Business Rules

## BR-01: Send Message
- User must be authenticated (JWT validated via socket middleware)
- Message text: 1–1000 chars, trimmed, HTML-escaped (XSS prevention)
- Persist to chat_messages table
- Broadcast chat:message to all room members including sender

## BR-02: Load History
- GET /api/rooms/:id/messages returns last 100 messages ordered by createdAt ASC
- Each message includes: id, message, createdAt, user { id, username, avatarUrl }

## BR-03: Typing Indicators
- Client emits chat:typing:start when user begins typing
- Server broadcasts chat:typing to room (excluding sender)
- Client emits chat:typing:stop after 3s inactivity or on send
- Server broadcasts chat:typing:stop to room

## BR-04: Emoji Support
- Emoji picker (emoji-picker-react, free) inserts emoji into input
- Emojis stored as Unicode in message text — no special handling needed

## BR-05: Auto-scroll
- Chat list auto-scrolls to bottom on new message
- If user has scrolled up manually, auto-scroll is suppressed
- "New messages ↓" badge shown when suppressed and new message arrives

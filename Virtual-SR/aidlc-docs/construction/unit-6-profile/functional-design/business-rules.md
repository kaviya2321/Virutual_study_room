# Unit 6: Profile & Media — Business Rules

## Profile
- GET /api/users/:username — public profile (no auth required)
- PUT /api/users/me — update username/bio (auth required, IDOR protected)
- POST /api/users/me/avatar — upload image to Cloudinary (auth, multer 2MB limit)
- Avatar fallback: initials-based div when avatarUrl is null

## Cloudinary Avatar Upload
- Accept: image/jpeg, image/png, image/webp only
- Max size: 2MB (enforced by multer)
- Upload to folder: 'focushub/avatars'
- Delete old avatar from Cloudinary before uploading new one
- Return: { avatarUrl } — stored in users.avatarUrl

## Notifications
- GET /api/notifications — user's last 20 notifications (auth)
- PUT /api/notifications/read-all — mark all as read (auth)
- Real-time delivery: Socket.IO emits 'notification' event to user's personal room `user:{userId}`
- Notification types: session_complete, badge_earned, challenge_complete, room_joined

## Music Player
- YouTube IFrame API embedded in study room
- Playlists: Lo-fi Hip Hop, Rain Sounds, Nature Ambience (YouTube playlist IDs)
- Play/pause + volume slider
- State is local per user (not synced across room)

## Webcam Preview
- Toggle local webcam via MediaDevices API
- Local stream only — not broadcast to others
- Graceful permission denied handling

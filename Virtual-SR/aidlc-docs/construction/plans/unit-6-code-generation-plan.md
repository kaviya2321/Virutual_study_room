# Unit 6: Profile & Media — Code Generation Plan

## Checklist
- [x] Step 1: server/src/config/cloudinary.js
- [x] Step 2: cloudinaryService.js
- [x] Step 3: notificationRepository.js
- [x] Step 4: notificationService.js
- [x] Step 5: notificationController.js + notification.routes.js
- [x] Step 6: Update userController.js — uploadAvatar
- [x] Step 7: Register notification routes in app.js
- [x] Step 8: Wire notifications into gamificationService + timerHandlers
- [x] Step 9: Emit notifications via Socket.IO to user personal room
- [x] Step 10: ProfilePage.jsx (full implementation)
- [x] Step 11: AvatarUpload.jsx
- [x] Step 12: MusicPlayer.jsx (YouTube IFrame)
- [x] Step 13: WebcamPreview.jsx
- [x] Step 14: NotificationBell.jsx
- [x] Step 15: Replace music/webcam stubs in RoomPage.jsx
- [x] Step 16: Add multer + cloudinary to server package.json

## Story Traceability
- [x] Story 7.1 (View Profile) → Steps 10
- [x] Story 7.2 (Upload Avatar) → Steps 1,2,6,11
- [x] Story 7.3 (Edit Profile) → Steps 6,10
- [x] Story 9.1 (Music Player) → Steps 12,15
- [x] Story 10.1 (Toast Notifications) → Steps 4,8,9
- [x] Story 10.2 (Notification Center) → Steps 3,4,5,14
- [x] Story 11.1 (Webcam Preview) → Steps 13,15

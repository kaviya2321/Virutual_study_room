# FocusHub — Application Design (Consolidated)

## Overview

FocusHub is a full-stack virtual study room platform built with React + Vite (frontend) and Node.js + Express (backend), connected via REST API and Socket.IO for real-time features. MySQL (PlanetScale) is the primary database accessed via Prisma ORM.

---

## Architecture Summary

```
[Browser Client]
      |
      |-- HTTP REST -------> [Express REST API]
      |                            |
      |-- Socket.IO <-----------> [Socket.IO Server]
                                   |
                              [Service Layer]
                                   |
                              [Prisma ORM]
                                   |
                          [PlanetScale MySQL]
                                   
                          [Cloudinary]  <-- avatar uploads
                          [Resend]      <-- password reset emails
                          [YouTube]     <-- ambient music (client-side only)
```

---

## Component Summary

### Frontend (11 modules)
| Module | Purpose |
|---|---|
| FE-01 AuthModule | Register, login, logout, forgot/reset password, protected routes |
| FE-02 LandingModule | Public landing page, navbar, hero, features, testimonials |
| FE-03 StudyRoomModule | Room list, create room, room page, join/leave |
| FE-04 PomodoroModule | Synchronized circular timer, focus/break modes |
| FE-05 ChatModule | Real-time group chat, typing indicators, emoji |
| FE-06 DashboardModule | Stats cards, Chart.js charts, leaderboards, activity feed |
| FE-07 ProfileModule | Profile view, avatar upload, edit profile |
| FE-08 GamificationModule | XP bar, level badge, achievements, daily challenges |
| FE-09 MusicModule | YouTube IFrame ambient music player |
| FE-10 NotificationModule | Toast notifications, notification bell + dropdown |
| FE-11 WebcamModule | Local webcam preview toggle |

### Backend (10 components)
| Component | Purpose |
|---|---|
| BE-01 AuthController | Auth endpoints + JWT + Resend password reset |
| BE-02 RoomController | Room CRUD endpoints |
| BE-03 UserController | Profile endpoints + Cloudinary avatar upload |
| BE-04 SessionController | Session recording + dashboard aggregation |
| BE-05 ChatController | Chat history endpoint |
| BE-06 NotificationController | Notification fetch + mark read |
| BE-07 SocketHandler | All Socket.IO real-time event handling |
| BE-08 GamificationService | XP, levels, badges, streaks, dynamic challenges |
| BE-09 AuthMiddleware | JWT validation on all protected routes |
| BE-10 ValidationMiddleware | Input validation + sanitization on all endpoints |

### Infrastructure (4 services)
| Service | Purpose |
|---|---|
| INFRA-01 PlanetScale | MySQL database (free tier) |
| INFRA-02 Cloudinary | Avatar image storage (free tier) |
| INFRA-03 Resend | Password reset emails (free tier, 100/day) |
| INFRA-04 YouTube IFrame | Ambient music streaming (client-side) |

---

## Key Design Decisions

1. **Stateless backend**: JWT-based auth with no server-side sessions — enables horizontal scaling on Render free tier
2. **Socket.IO timer in memory**: Timer state held in server Map for low-latency sync; persisted to DB for reconnection recovery
3. **Prisma ORM**: Parameterized queries by default — satisfies SECURITY-05 (injection prevention)
4. **Layered architecture**: Controllers are thin; all business logic in services; data access only in repositories
5. **Context providers**: AuthContext + SocketContext wrap the entire app; NotificationContext wraps authenticated routes
6. **Cloudinary for avatars**: Avoids storing binary data in MySQL; free tier supports student usage
7. **GamificationService is server-authoritative**: XP, badges, and challenges are computed server-side only — never trusted from client

---

## Detailed Artifacts
- Components: `components.md`
- Methods: `component-methods.md`
- Services: `services.md`
- Dependencies: `component-dependency.md`

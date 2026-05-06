# FocusHub — User Personas

---

## Persona 1: Guest Visitor

**Name**: Alex (Prospective Student)
**Age**: 19
**Role**: Unauthenticated visitor browsing the platform

### Characteristics
- Heard about FocusHub from a friend or social media
- Wants to understand what the platform offers before signing up
- May be skeptical about yet another productivity app
- Values simplicity and a clean first impression

### Goals
- Quickly understand what FocusHub does
- See what study rooms look like before committing
- Register easily without friction

### Pain Points
- Cluttered landing pages with too much information
- Forced registration before seeing any value
- Slow or confusing onboarding

### Relevant Epics
- Epic 1: Authentication & Onboarding
- Epic 2: Landing Page & Navigation

---

## Persona 2: Registered Student

**Name**: Priya (Active Learner)
**Age**: 21
**Role**: Authenticated student using FocusHub regularly

### Characteristics
- College student balancing coursework, part-time work, and social life
- Struggles with focus and procrastination when studying alone
- Motivated by social accountability and visible progress
- Uses phone and laptop interchangeably

### Goals
- Join a study room and stay focused with others
- Track daily and weekly study progress
- Earn achievements and maintain streaks for motivation
- Listen to ambient music while studying
- Chat with roommates without leaving the study environment

### Pain Points
- Losing track of time while studying
- Feeling isolated when studying remotely
- No visibility into personal productivity trends
- Distracting notifications from other apps

### Relevant Epics
- Epic 3: Study Room System
- Epic 4: Pomodoro Timer
- Epic 5: Live Chat
- Epic 6: Dashboard & Analytics
- Epic 7: Profile & Avatars
- Epic 8: Gamification
- Epic 9: Music Player
- Epic 10: Notifications

---

## Persona 3: Room Creator

**Name**: Jordan (Study Group Organizer)
**Age**: 22
**Role**: Authenticated student who creates and manages study rooms

### Characteristics
- Naturally takes initiative in group settings
- Organizes study sessions for classmates or friends
- Wants control over who joins their room
- Cares about room atmosphere and productivity

### Goals
- Create a focused, distraction-free study environment for a group
- Control room access (public vs private with password)
- Manage the shared Pomodoro timer for the group
- Monitor who is active in the room
- Delete or close the room when the session ends

### Pain Points
- Uninvited participants disrupting the study session
- No way to coordinate break times across the group
- Lack of visibility into who is actually studying vs idle

### Relevant Epics
- Epic 3: Study Room System
- Epic 4: Pomodoro Timer
- Epic 5: Live Chat

---

## Persona-to-Epic Mapping

| Epic | Guest Visitor | Registered Student | Room Creator |
|---|---|---|---|
| Epic 1: Auth & Onboarding | Primary | Primary | Primary |
| Epic 2: Landing Page | Primary | Secondary | Secondary |
| Epic 3: Study Room System | View only | Primary | Primary |
| Epic 4: Pomodoro Timer | — | Primary | Primary |
| Epic 5: Live Chat | — | Primary | Primary |
| Epic 6: Dashboard | — | Primary | Secondary |
| Epic 7: Profile | — | Primary | Primary |
| Epic 8: Gamification | — | Primary | Secondary |
| Epic 9: Music Player | — | Primary | Primary |
| Epic 10: Notifications | — | Primary | Primary |

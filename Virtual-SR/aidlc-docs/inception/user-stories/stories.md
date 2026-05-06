# FocusHub — User Stories

**Format**: Epic-Based with Standard Given/When/Then acceptance criteria
**Priority**: MoSCoW (Must / Should / Could / Won't)

---

# Epic 1: Authentication & Onboarding

## Story 1.1 — User Registration
**Priority**: Must
**As a** guest visitor,
**I want to** register with a username, email, and password,
**So that** I can access the full FocusHub platform.

### Acceptance Criteria
**Given** I am on the registration page,
**When** I submit a valid username, email, and password (min 8 chars),
**Then** my account is created, I am logged in automatically, and redirected to the dashboard.

**Given** I submit an email that is already registered,
**When** the form is submitted,
**Then** I see an error message "Email already in use" and the form is not submitted.

**Given** I submit a password shorter than 8 characters,
**When** the form is submitted,
**Then** I see an inline validation error before submission.

---

## Story 1.2 — User Login
**Priority**: Must
**As a** registered student,
**I want to** log in with my email and password,
**So that** I can access my dashboard and study rooms.

### Acceptance Criteria
**Given** I enter valid credentials,
**When** I click Login,
**Then** I receive a JWT token, am redirected to the dashboard, and my session persists on refresh.

**Given** I enter incorrect credentials,
**When** I click Login,
**Then** I see "Invalid email or password" and am not logged in.

**Given** I fail login 5 times within 15 minutes,
**When** I attempt a 6th login,
**Then** I see a rate-limit message and cannot attempt again for 15 minutes.

---

## Story 1.3 — User Logout
**Priority**: Must
**As a** registered student,
**I want to** log out of my account,
**So that** my session is ended securely.

### Acceptance Criteria
**Given** I am logged in,
**When** I click Logout,
**Then** my JWT is cleared, I am redirected to the home page, and protected routes are inaccessible.

---

## Story 1.4 — Forgot Password
**Priority**: Should
**As a** registered student,
**I want to** reset my password via email,
**So that** I can regain access if I forget my credentials.

### Acceptance Criteria
**Given** I enter a registered email on the forgot password page,
**When** I submit the form,
**Then** a password reset email is sent via Resend with a tokenized link valid for 1 hour.

**Given** I click the reset link and enter a new password,
**When** I submit,
**Then** my password is updated, the token is invalidated, and I am redirected to login.

**Given** I use an expired or invalid reset token,
**When** I submit the reset form,
**Then** I see "Reset link is invalid or expired."

---

## Story 1.5 — Protected Routes
**Priority**: Must
**As a** guest visitor,
**I want to** be redirected to login when accessing protected pages,
**So that** unauthenticated access is prevented.

### Acceptance Criteria
**Given** I am not logged in,
**When** I navigate to /dashboard, /rooms, or /profile,
**Then** I am redirected to /login with a message "Please log in to continue."

---

# Epic 2: Landing Page & Navigation

## Story 2.1 — Landing Page Hero
**Priority**: Must
**As a** guest visitor,
**I want to** see a compelling hero section on the home page,
**So that** I immediately understand what FocusHub is and am motivated to sign up.

### Acceptance Criteria
**Given** I visit the home page,
**When** the page loads,
**Then** I see the FocusHub logo, tagline, an animated study illustration, and a "Start Studying" CTA button.

**Given** I click "Start Studying",
**When** I am not logged in,
**Then** I am taken to the registration page.

---

## Story 2.2 — Responsive Navbar
**Priority**: Must
**As a** visitor or student,
**I want to** navigate the site using a clear navbar,
**So that** I can reach any section quickly.

### Acceptance Criteria
**Given** I am on any page on desktop,
**When** the page loads,
**Then** I see links: Home, Features, Study Rooms, Dashboard, About, and Login/Register.

**Given** I am on a mobile device,
**When** the page loads,
**Then** the navbar collapses to a hamburger menu that expands on tap.

**Given** I am logged in,
**When** I view the navbar,
**Then** Login/Register is replaced with my avatar and a logout option.

---

## Story 2.3 — Features & Testimonials Sections
**Priority**: Should
**As a** guest visitor,
**I want to** see platform features and social proof,
**So that** I feel confident signing up.

### Acceptance Criteria
**Given** I scroll down the landing page,
**When** I reach the features section,
**Then** I see at least 4 feature cards with icons and descriptions.

**Given** I continue scrolling,
**When** I reach the testimonials section,
**Then** I see at least 3 student testimonials with names and quotes.

---

# Epic 3: Study Room System

## Story 3.1 — Create Study Room
**Priority**: Must
**As a** room creator,
**I want to** create a study room with a name, description, capacity, and visibility setting,
**So that** I can host a focused group study session.

### Acceptance Criteria
**Given** I am logged in and on the Study Rooms page,
**When** I click "Create Room" and fill in name, description, capacity (1–50), and visibility (public/private),
**Then** the room is created and I am taken to the room page as the creator.

**Given** I set the room to private,
**When** I create it,
**Then** I am prompted to set a room password.

**Given** I leave the room name blank,
**When** I submit,
**Then** I see "Room name is required" and the form is not submitted.

---

## Story 3.2 — Browse & Search Public Rooms
**Priority**: Must
**As a** registered student,
**I want to** browse and search public study rooms,
**So that** I can find a room that matches my study needs.

### Acceptance Criteria
**Given** I navigate to Study Rooms,
**When** the page loads,
**Then** I see a list of public rooms with name, description, participant count, and capacity.

**Given** I type in the search bar,
**When** I enter a keyword,
**Then** the room list filters in real-time to show matching rooms.

**Given** a room is at full capacity,
**When** I view it in the list,
**Then** it is marked "Full" and the Join button is disabled.

---

## Story 3.3 — Join a Study Room
**Priority**: Must
**As a** registered student,
**I want to** join a public or private study room,
**So that** I can study alongside others.

### Acceptance Criteria
**Given** I click Join on a public room,
**When** the room is not full,
**Then** I enter the room and see the current participants, timer, and chat.

**Given** I click Join on a private room,
**When** prompted,
**Then** I must enter the correct password to enter; wrong password shows "Incorrect room password."

**Given** I join a room,
**When** I enter,
**Then** all other participants see a notification "[Username] joined the room."

---

## Story 3.4 — Leave a Study Room
**Priority**: Must
**As a** registered student,
**I want to** leave a study room,
**So that** I can end my session without affecting others.

### Acceptance Criteria
**Given** I am in a room,
**When** I click Leave Room,
**Then** I am removed from the participant list and redirected to the Study Rooms page.

**Given** I leave,
**When** I exit,
**Then** other participants see "[Username] left the room."

---

## Story 3.5 — Delete a Study Room
**Priority**: Should
**As a** room creator,
**I want to** delete my study room,
**So that** I can close the session when it's over.

### Acceptance Criteria
**Given** I am the room creator,
**When** I click Delete Room and confirm,
**Then** the room is removed, all participants are disconnected, and redirected to Study Rooms.

**Given** I am not the room creator,
**When** I view the room,
**Then** I do not see the Delete Room option.

---

## Story 3.6 — View Active Participants
**Priority**: Must
**As a** room participant,
**I want to** see who is currently in the room,
**So that** I feel the social presence of studying together.

### Acceptance Criteria
**Given** I am in a room,
**When** the room loads,
**Then** I see a list of participants with their avatars, usernames, and online indicators.

**Given** a participant joins or leaves,
**When** the event occurs,
**Then** the participant list updates in real-time without a page refresh.

---

# Epic 4: Pomodoro Timer

## Story 4.1 — Synchronized Room Timer
**Priority**: Must
**As a** room participant,
**I want to** see a shared Pomodoro timer synchronized across all room members,
**So that** everyone studies and breaks at the same time.

### Acceptance Criteria
**Given** I am in a room,
**When** the timer is running,
**Then** I see the same remaining time as all other participants, updated every second via Socket.IO.

**Given** the timer is started by any participant,
**When** the event fires,
**Then** all participants see the timer begin simultaneously.

---

## Story 4.2 — Timer Controls
**Priority**: Must
**As a** room participant,
**I want to** start, pause, and reset the shared timer,
**So that** the group can manage their focus sessions flexibly.

### Acceptance Criteria
**Given** the timer is stopped,
**When** I click Start,
**Then** the timer begins counting down from 25:00 and all participants see it start.

**Given** the timer is running,
**When** I click Pause,
**Then** the timer freezes and all participants see it paused at the same time.

**Given** I click Reset,
**When** confirmed,
**Then** the timer resets to 25:00 in focus mode for all participants.

---

## Story 4.3 — Focus and Break Modes
**Priority**: Must
**As a** room participant,
**I want to** the timer to automatically switch between focus (25 min) and break (5 min) modes,
**So that** I follow the Pomodoro technique without manual intervention.

### Acceptance Criteria
**Given** a 25-minute focus session completes,
**When** the timer reaches 0:00,
**Then** all participants see a session-complete notification and the timer switches to 5-minute break mode.

**Given** a 5-minute break completes,
**When** the timer reaches 0:00,
**Then** the timer switches back to focus mode and participants are notified.

---

## Story 4.4 — Session Completion Tracking
**Priority**: Must
**As a** registered student,
**I want to** have my completed Pomodoro sessions recorded,
**So that** my dashboard and gamification stats are accurate.

### Acceptance Criteria
**Given** a focus session timer reaches 0:00,
**When** the session completes,
**Then** a study_session record is saved to the database for my user with duration, type, and timestamp.

---

# Epic 5: Live Chat

## Story 5.1 — Send and Receive Messages
**Priority**: Must
**As a** room participant,
**I want to** send and receive real-time chat messages in the study room,
**So that** I can communicate with other participants without leaving the room.

### Acceptance Criteria
**Given** I am in a room,
**When** I type a message and press Enter or Send,
**Then** my message appears instantly in the chat for all participants with my avatar, username, and timestamp.

**Given** another participant sends a message,
**When** the event fires,
**Then** I see their message appear in real-time without refreshing.

---

## Story 5.2 — Chat History on Join
**Priority**: Should
**As a** room participant,
**I want to** see recent chat history when I join a room,
**So that** I have context for the ongoing conversation.

### Acceptance Criteria
**Given** I join a room,
**When** the chat loads,
**Then** I see the last 100 messages with sender, text, and timestamp.

---

## Story 5.3 — Typing Indicators
**Priority**: Should
**As a** room participant,
**I want to** see when others are typing,
**So that** I know a response is coming.

### Acceptance Criteria
**Given** another participant is typing,
**When** they have been typing for more than 1 second,
**Then** I see "[Username] is typing..." below the chat input.

**Given** they stop typing for 3 seconds,
**When** the timeout fires,
**Then** the typing indicator disappears.

---

## Story 5.4 — Emoji Support
**Priority**: Could
**As a** room participant,
**I want to** use emojis in chat messages,
**So that** I can express reactions quickly.

### Acceptance Criteria
**Given** I click the emoji picker icon,
**When** the picker opens,
**Then** I can select an emoji and it is inserted into my message input.

---

# Epic 6: Dashboard & Analytics

## Story 6.1 — Personal Study Stats
**Priority**: Must
**As a** registered student,
**I want to** see my daily and weekly study statistics on my dashboard,
**So that** I can track my productivity over time.

### Acceptance Criteria
**Given** I navigate to the dashboard,
**When** the page loads,
**Then** I see: today's study hours, weekly bar chart (Chart.js), study streak, focus score, and total Pomodoros completed.

**Given** I have no sessions today,
**When** I view the dashboard,
**Then** daily hours shows "0h 0m" and the chart shows zero for today.

---

## Story 6.2 — Global Leaderboard
**Priority**: Should
**As a** registered student,
**I want to** see a global leaderboard of top studiers,
**So that** I am motivated by friendly competition.

### Acceptance Criteria
**Given** I view the dashboard,
**When** the leaderboard loads,
**Then** I see the top 10 users ranked by total study hours with their avatars and usernames.

**Given** I am in the top 10,
**When** I view the leaderboard,
**Then** my entry is highlighted.

---

## Story 6.3 — Room-Based Leaderboard
**Priority**: Should
**As a** room participant,
**I want to** see a leaderboard of top studiers within a specific room,
**So that** I can see how I compare to my study group.

### Acceptance Criteria
**Given** I am in a study room,
**When** I view the room leaderboard tab,
**Then** I see participants ranked by total study hours logged in that room.

---

## Story 6.4 — Recent Activity Feed
**Priority**: Could
**As a** registered student,
**I want to** see a feed of my recent activity,
**So that** I can review what I've accomplished.

### Acceptance Criteria
**Given** I view the dashboard,
**When** the activity feed loads,
**Then** I see the last 10 events (sessions completed, badges earned, rooms joined) with timestamps.

---

# Epic 7: Profile & Avatars

## Story 7.1 — View Profile
**Priority**: Must
**As a** registered student,
**I want to** view my profile page,
**So that** I can see my stats, achievements, and identity on the platform.

### Acceptance Criteria
**Given** I navigate to /profile/my-username,
**When** the page loads,
**Then** I see my avatar, username, bio, total study hours, XP level, achievements, and joined rooms.

---

## Story 7.2 — Upload Profile Picture
**Priority**: Should
**As a** registered student,
**I want to** upload a custom profile picture,
**So that** I have a personal identity on the platform.

### Acceptance Criteria
**Given** I am on my profile page,
**When** I click the avatar and select an image file (JPG/PNG, max 2MB),
**Then** the image is uploaded to Cloudinary and my avatar updates across the platform.

**Given** I upload a file larger than 2MB,
**When** I submit,
**Then** I see "Image must be under 2MB."

**Given** I have not uploaded an avatar,
**When** my profile is viewed,
**Then** a default initials-based avatar is shown.

---

## Story 7.3 — Edit Profile
**Priority**: Should
**As a** registered student,
**I want to** edit my username and bio,
**So that** I can keep my profile up to date.

### Acceptance Criteria
**Given** I click Edit Profile,
**When** I update my username or bio and save,
**Then** the changes are reflected immediately on my profile and in chat/room participant lists.

**Given** I enter a username already taken,
**When** I save,
**Then** I see "Username already taken."

---

# Epic 8: Gamification

## Story 8.1 — Earn XP Points
**Priority**: Must
**As a** registered student,
**I want to** earn XP points for completing Pomodoro sessions,
**So that** I feel rewarded for my study effort.

### Acceptance Criteria
**Given** I complete a 25-minute focus session,
**When** the session ends,
**Then** 10 XP is added to my account and a toast notification shows "+10 XP earned."

---

## Story 8.2 — Productivity Levels
**Priority**: Should
**As a** registered student,
**I want to** progress through productivity levels as I earn XP,
**So that** I have a long-term sense of growth.

### Acceptance Criteria
**Given** my XP reaches a level threshold,
**When** the level-up occurs,
**Then** I see a level-up animation and my new level is shown on my profile and dashboard.

| Level | Name | XP Required |
|---|---|---|
| 1 | Beginner | 0 |
| 2 | Focused | 100 |
| 3 | Scholar | 300 |
| 4 | Master | 700 |
| 5 | Legend | 1500 |

---

## Story 8.3 — Achievement Badges
**Priority**: Should
**As a** registered student,
**I want to** earn achievement badges for reaching milestones,
**So that** I have visible recognition of my accomplishments.

### Acceptance Criteria
**Given** I complete my first Pomodoro session,
**When** the session ends,
**Then** I earn the "First Focus" badge and see a toast notification.

| Badge Key | Trigger |
|---|---|
| first_session | Complete first Pomodoro |
| sessions_10 | Complete 10 Pomodoros |
| sessions_50 | Complete 50 Pomodoros |
| streak_7 | 7-day study streak |
| streak_30 | 30-day study streak |
| hours_10 | 10 total study hours |
| hours_100 | 100 total study hours |

---

## Story 8.4 — Study Streak
**Priority**: Must
**As a** registered student,
**I want to** maintain a daily study streak,
**So that** I am motivated to study every day.

### Acceptance Criteria
**Given** I complete at least one Pomodoro session today,
**When** the session ends,
**Then** my streak increments by 1 if I also studied yesterday, or resets to 1 if I missed a day.

**Given** I view my dashboard,
**When** the page loads,
**Then** I see my current streak count with a flame icon.

---

## Story 8.5 — Dynamic Daily Challenges
**Priority**: Should
**As a** registered student,
**I want to** receive a personalized daily challenge based on my recent history,
**So that** I am pushed to improve incrementally.

### Acceptance Criteria
**Given** it is a new day (midnight UTC),
**When** the challenge generation runs,
**Then** I receive a challenge based on my last 7 days of sessions (e.g., if I averaged 2 Pomodoros/day, today's target is 3).

**Given** I am a new user with no history,
**When** my challenge is generated,
**Then** I receive a starter challenge: "Complete 2 Pomodoro sessions today."

**Given** I complete my daily challenge,
**When** the last required session ends,
**Then** I see a "Challenge Complete!" toast and earn bonus XP (25 XP).

---

# Epic 9: Music Player

## Story 9.1 — Ambient Music in Study Room
**Priority**: Should
**As a** room participant,
**I want to** play ambient music while studying,
**So that** I can create a focused atmosphere.

### Acceptance Criteria
**Given** I am in a study room,
**When** I open the music section,
**Then** I see playlist options: Lo-fi Hip Hop, Rain Sounds, Nature Ambience (via YouTube IFrame API).

**Given** I select a playlist and click Play,
**When** the player loads,
**Then** the YouTube embed plays the selected stream with volume control.

**Given** I adjust the volume slider,
**When** I drag it,
**Then** the player volume changes in real-time.

**Note**: Music playback is local to each user — not synchronized across the room.

---

# Epic 10: Notifications

## Story 10.1 — In-App Toast Notifications
**Priority**: Must
**As a** registered student,
**I want to** see toast notifications for key events,
**So that** I am informed of important activity without interrupting my flow.

### Acceptance Criteria
**Given** a key event occurs (Pomodoro complete, badge earned, challenge complete, room join/leave),
**When** the event fires,
**Then** a toast notification appears in the corner for 4 seconds with the event message.

---

## Story 10.2 — Notification Center
**Priority**: Should
**As a** registered student,
**I want to** view a history of my notifications,
**So that** I can review events I may have missed.

### Acceptance Criteria
**Given** I click the notification bell in the navbar,
**When** the dropdown opens,
**Then** I see my last 20 notifications with type, message, and timestamp.

**Given** I have unread notifications,
**When** I view the navbar,
**Then** a badge count shows the number of unread notifications.

**Given** I open the notification dropdown,
**When** it opens,
**Then** all visible notifications are marked as read.

---

# Epic 11: Webcam Preview

## Story 11.1 — Local Webcam Toggle
**Priority**: Could
**As a** room participant,
**I want to** toggle my webcam on and off within the study room,
**So that** I can see myself and feel more present while studying.

### Acceptance Criteria
**Given** I am in a study room,
**When** I click the camera icon,
**Then** my browser requests camera permission and shows my local webcam feed in a small card.

**Given** I click the camera icon again,
**When** the stream is active,
**Then** the webcam feed stops and the card shows a placeholder icon.

**Given** I deny camera permission,
**When** the request is rejected,
**Then** I see "Camera access denied. Please allow camera in browser settings."

**Note**: Webcam feed is local only — not streamed to other participants.

---

# Story Summary

| Epic | Stories | Priority Breakdown |
|---|---|---|
| Epic 1: Auth & Onboarding | 5 | 4 Must, 1 Should |
| Epic 2: Landing Page | 3 | 2 Must, 1 Should |
| Epic 3: Study Room System | 6 | 4 Must, 2 Should |
| Epic 4: Pomodoro Timer | 4 | 4 Must |
| Epic 5: Live Chat | 4 | 2 Must, 1 Should, 1 Could |
| Epic 6: Dashboard | 4 | 1 Must, 2 Should, 1 Could |
| Epic 7: Profile & Avatars | 3 | 1 Must, 2 Should |
| Epic 8: Gamification | 5 | 2 Must, 3 Should |
| Epic 9: Music Player | 1 | 1 Should |
| Epic 10: Notifications | 2 | 1 Must, 1 Should |
| Epic 11: Webcam Preview | 1 | 1 Could |
| **Total** | **38** | **21 Must, 13 Should, 3 Could** |

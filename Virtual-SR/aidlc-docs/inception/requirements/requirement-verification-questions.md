# FocusHub — Requirements Verification Questions

Please answer each question by filling in the letter choice after the `[Answer]:` tag.
If none of the options match your needs, choose the last option (Other/X) and describe your preference.
Let me know when you're done answering all questions.

---

## Section 1: Technical Clarifications

## Question 1
Which MySQL hosting option do you prefer for the free tier database?

A) PlanetScale (free tier — serverless MySQL, generous limits)
B) Railway (free tier — MySQL with $5/month free credit)
C) Clever Cloud (free tier — MySQL addon)
D) Aiven (free tier — MySQL 1 month trial)
E) FreeSQLDatabase.com (completely free, limited)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 2
For the ambient music / lo-fi player, which audio source approach do you prefer?

A) Embed YouTube IFrame API (free, no audio files needed — streams from YouTube)
B) Use free Creative Commons audio files hosted on a CDN (e.g., Freesound.org tracks bundled or linked)
C) Use Mixkit or Pixabay free music (downloadable, host in project)
D) Use a free radio stream API (e.g., Radio Browser API)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 3
For the webcam feature in study rooms, what scope do you want?

A) UI placeholder only — show a camera icon/card with "Camera coming soon" (no actual webcam integration)
B) Basic webcam preview using browser MediaDevices API (local camera only, no streaming to others)
C) Full peer-to-peer webcam streaming using WebRTC (free, but complex setup)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 4
For the weekly productivity graph and dashboard charts, which charting library do you prefer?

A) Recharts (React-native, free, popular)
B) Chart.js with react-chartjs-2 (free, widely used)
C) Nivo (free, beautiful, React-based)
D) Tremor (free, Tailwind-based React charts)
X) Other (please describe after [Answer]: tag below)

[Answer]: B
---

## Question 5
For the "Forgot Password" feature, since free email services have limits, which approach do you prefer?
For the "Forgot Password" feature, since free email services have limits, which approach do you prefer?

A) UI only — show the forgot password form/page but no actual email sending (placeholder)
B) Use Nodemailer with Gmail SMTP (free, requires Gmail app password setup)
C) Use Resend free tier (100 emails/day free)
D) Use Brevo (formerly Sendinblue) free tier (300 emails/day free)
X) Other (please describe after [Answer]: tag below)

[Answer]: C
---

## Question 6
For user avatars on the Profile page, which approach do you prefer?
For user avatars on the Profile page, which approach do you prefer?

A) Gravatar (free, auto-generated from email)
B) DiceBear Avatars API (free, generates fun avatars from username)
C) UI Avatars (free, generates initials-based avatars)
D) Allow users to upload a custom image (requires file storage — Cloudinary free tier)
X) Other (please describe after [Answer]: tag below)

[Answer]: D

## Section 2: Feature Scope

## Question 7
For the Leaderboard on the Dashboard, what scope do you want?

For the Leaderboard on the Dashboard, what scope do you want?

A) Global leaderboard — all registered users ranked by total study hours
B) Room-based leaderboard — top studiers within each study room
C) Both global and room-based leaderboards
D) Friends/following leaderboard only (requires social follow system)
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 8
For private study rooms, how should the access control work?

For private study rooms, how should the access control work?

A) Password-protected rooms — creator sets a room password, joiners must enter it
B) Invite-only — creator shares a unique invite link/code
C) Both password and invite link options
D) Approval-based — creator approves join requests
X) Other (please describe after [Answer]: tag below)

[Answer]: c

## Question 9
For the Daily Challenges in the gamification system, what type of challenges do you want?

For the Daily Challenges in the gamification system, what type of challenges do you want?

A) Predefined static challenges (e.g., "Study for 2 hours today", "Complete 4 Pomodoros")
B) Dynamic challenges generated based on user history
C) Simple milestone-based (first session, 10 sessions, 100 hours, etc.)
D) Skip daily challenges — focus on streaks and badges only
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 10
What is the target initial deployment environment?

What is the target initial deployment environment?

A) Local development only for now — deployment guide as documentation
B) Deploy frontend to Vercel + backend to Render + free DB immediately
C) Docker Compose for local, with deployment guide for Vercel/Render
D) All of the above — local dev + Docker + cloud deployment guide
X) Other (please describe after [Answer]: tag below)

[Answer]: D

## Section 3: Extensions

## Question 11 — Security Extension
Should security extension rules be enforced for this project?

Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
X) Other (please describe after [Answer]: tag below)

[Answer]: A
## Question 12 — Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
B) Partial — enforce PBT rules only for pure functions and serialization round-trips (suitable for projects with limited algorithmic complexity)
C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers with no significant business logic)
X) Other (please describe after [Answer]: tag below)

[Answer]: B
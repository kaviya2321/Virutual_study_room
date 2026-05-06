# Unit 5: Dashboard & Gamification — Business Rules

## Dashboard Stats
- Daily hours: sum of durationMinutes for focus sessions completed today / 60
- Weekly data: last 7 days, grouped by day, sum of minutes per day
- Focus score: (completed focus sessions / total focus sessions started) * 100, last 30 days
- Study streak: consecutive days with at least 1 completed focus session
- Total Pomodoros: count of completed focus sessions all-time

## Leaderboard
- Global: top 10 users by total study hours (sum durationMinutes / 60), all-time
- Room-based: top studiers by total hours in a specific room

## Gamification — XP
- 10 XP per completed focus session
- XP awarded in timerHandlers on session complete (already wired)
- Level thresholds: L1=0, L2=100, L3=300, L4=700, L5=1500

## Gamification — Badges
Badge keys and triggers:
- first_session: first completed focus session
- sessions_10: 10 completed sessions
- sessions_50: 50 completed sessions
- streak_7: 7-day streak
- streak_30: 30-day streak
- hours_10: 10 total study hours
- hours_100: 100 total study hours

## Gamification — Dynamic Daily Challenges
- Generated at midnight UTC (or on first login of the day if not yet generated)
- Logic: query last 7 days average sessions/day → target = avg + 1 (min 2 for new users)
- Challenge stored as JSON in user record or separate table (use users.bio workaround — actually use a challenges Map in memory + DB via a simple approach)
- Challenge types: "Complete N Pomodoro sessions today"
- Completion: when daily session count reaches target → award 25 bonus XP
- Reset: new challenge generated each day

## Streak Update Logic
- On session complete: compare user.lastStudyDate with today (UTC)
  - Same day: no change
  - Yesterday: streak + 1, update lastStudyDate
  - Older: streak = 1, update lastStudyDate

# Unit 3: Pomodoro Timer — Business Rules

## Timer State Shape
```js
TimerState {
  mode:      'focus' | 'break'
  timeLeft:  number  // seconds remaining
  isRunning: boolean
  startedAt: number | null  // Date.now() when last started
}
```
Default: { mode: 'focus', timeLeft: 1500, isRunning: false, startedAt: null }

## BR-01: Start
- Any room member may start the timer
- Sets isRunning = true, startedAt = Date.now()
- Server starts a 1-second setInterval for the room (if not already running)
- Broadcasts timer:state to all room members

## BR-02: Pause
- Any room member may pause
- Sets isRunning = false, startedAt = null
- Clears the room interval
- Broadcasts timer:state

## BR-03: Reset
- Any room member may reset
- Sets timeLeft = mode duration, isRunning = false, startedAt = null
- Clears the room interval
- Broadcasts timer:state

## BR-04: Tick (server-driven)
- Server interval fires every 1000ms while isRunning = true
- Decrements timeLeft by 1
- Broadcasts timer:tick { timeLeft, mode } to room
- When timeLeft reaches 0: triggers BR-05

## BR-05: Session Complete
- Clears interval
- If mode was 'focus': records StudySession for all online room members
- Switches mode: focus→break (300s), break→focus (1500s)
- Sets isRunning = false
- Persists new timerState to rooms.timerState in DB
- Broadcasts timer:complete { completedMode, nextMode, timeLeft }

## BR-06: Reconnection Sync
- On socket join-room, server immediately emits timer:state with current snapshot
- Client syncs display to server state on receipt

## BR-07: Browser Notification
- Client requests Notification permission on room page mount
- On timer:complete: show browser Notification if permission = 'granted'
- Message: "Focus session complete! Time for a break 🎉" or "Break over! Back to work 💪"

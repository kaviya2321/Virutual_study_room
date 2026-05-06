# Unit 3: Pomodoro Timer — NFR Design Patterns

## Server-Side Timer Map
```
roomTimers: Map<roomId, { state: TimerState, interval: NodeJS.Timeout | null }>
```
One entry per active room. Interval created on start, cleared on pause/reset/complete.

## Broadcast Pattern
All timer events use: io.to(`room:${roomId}`).emit(event, payload)
Guarantees all members see identical state — no client drift.

## Reconnection Sync
On join-room socket event, server emits timer:state immediately with current snapshot.
Client useTimer hook listens for timer:state and overwrites local display.

## Session Recording (fire-and-forget)
Session DB writes are async and non-blocking. Errors logged but do not affect timer broadcast.

## Circular Progress Ring (SVG)
```
circumference = 2 * π * r  (r = 54)
strokeDashoffset = circumference * (1 - timeLeft / totalDuration)
```
Animated with CSS transition: stroke-dashoffset 1s linear

# Unit 2: Study Room System — Infrastructure Design

## No new infrastructure services required
Unit 2 uses the same infrastructure established in Unit 1:
- PlanetScale MySQL (rooms, room_members tables already in schema)
- Render Web Service (Express + Socket.IO)
- Vercel (React frontend)

## Socket.IO Server Setup (added to Unit 1 server)
Socket.IO server is initialized in `src/server.js` alongside Express.
JWT auth middleware applied to Socket.IO handshake.

## Security Compliance
| Rule | Status |
|---|---|
| SECURITY-05 (Input validation) | Compliant — express-validator on all room endpoints |
| SECURITY-08 (Access control) | Compliant — creator-only delete, server-side capacity, password never returned |
| SECURITY-15 (Error handling) | Compliant — all async handlers wrapped with try/catch → next(err) |

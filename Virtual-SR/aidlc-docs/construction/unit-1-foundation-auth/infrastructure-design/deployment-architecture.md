# Unit 1: Foundation & Auth — Deployment Architecture

## Production Architecture

```
Student's Browser
      |
      | HTTPS
      +---> Vercel CDN (React SPA)
      |       focushub.vercel.app
      |
      | HTTPS API calls
      +---> Render Web Service (Express + Socket.IO)
      |       focushub-api.onrender.com
      |             |
      |             | TLS MySQL
      |             +---> PlanetScale (MySQL)
      |             |
      |             | HTTPS
      |             +---> Resend API (email)
```

## Local Development Architecture

```
Developer Machine
      |
      +---> Vite Dev Server :5173 (React SPA, HMR)
      |
      +---> Node.js Express :5000 (API + Socket.IO)
      |             |
      |             +---> MySQL :3306 (Docker Compose)
      |             |
      |             +---> Resend API (or mock in dev)
```

## Deployment Steps

### First-time setup
1. Clone repo
2. `cp server/.env.example server/.env` — fill in values
3. `cp client/.env.example client/.env` — fill in values
4. `docker-compose up -d` — start local MySQL
5. `cd server && npm install && npx prisma db push` — sync schema
6. `cd server && npm run dev` — start backend
7. `cd client && npm install && npm run dev` — start frontend

### Production deployment
1. Push to GitHub
2. Connect Render to GitHub repo → auto-deploy on push
3. Connect Vercel to GitHub repo → auto-deploy on push
4. Set environment variables in Render and Vercel dashboards
5. Run `npx prisma db push` once against PlanetScale to sync schema

# FocusHub 🎯

> Virtual study rooms for students — study together, stay focused, achieve more.

**100% free stack**: React + Vite + Tailwind CSS | Node.js + Express + Socket.IO | MySQL (PlanetScale) | Vercel + Render

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- Docker Desktop (for local MySQL)
- Git

### 1. Clone and setup

```bash
git clone <your-repo-url>
cd focushub
```

### 2. Start local database

```bash
docker-compose up -d
```

### 3. Setup server

```bash
cd server
cp .env.example .env
# Edit .env — fill in JWT_SECRET, RESEND_API_KEY, etc.
npm install
npx prisma db push      # sync schema to local MySQL
npm run dev             # starts on http://localhost:5000
```

### 4. Setup client

```bash
cd ../client
cp .env.example .env
npm install
npm run dev             # starts on http://localhost:5173
```

Open http://localhost:5173 — you're ready!

---

## Environment Variables

### Server (`server/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL connection string |
| `JWT_SECRET` | 32-byte random hex secret |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |
| `RESEND_API_KEY` | Resend API key (free tier) |
| `RESEND_FROM_EMAIL` | Sender email address |
| `CLIENT_URL` | Frontend URL (for CORS + reset links) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (Unit 6) |
| `CLOUDINARY_API_KEY` | Cloudinary API key (Unit 6) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (Unit 6) |

### Client (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API URL |
| `VITE_SOCKET_URL` | Socket.IO server URL |

---

## Free Deployment Guide

### Database — PlanetScale (free)
1. Sign up at https://planetscale.com
2. Create a database named `focushub`
3. Get connection string → set as `DATABASE_URL` in Render
4. Run `npx prisma db push` once to sync schema

### Backend — Render (free)
1. Sign up at https://render.com
2. New → Web Service → connect GitHub repo
3. Root directory: `server`
4. Build command: `npm install && npx prisma generate`
5. Start command: `node src/server.js`
6. Add all environment variables from `server/.env.example`

### Frontend — Vercel (free)
1. Sign up at https://vercel.com
2. Import GitHub repo
3. Root directory: `client`
4. Framework preset: Vite
5. Add environment variables:
   - `VITE_API_URL` = your Render service URL
   - `VITE_SOCKET_URL` = your Render service URL

---

## Project Structure

```
focushub/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # AuthContext, SocketContext
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Route-level pages
│   │   ├── services/       # API calls (Axios)
│   │   └── utils/
│   └── .env.example
├── server/                 # Node.js + Express backend
│   ├── src/
│   │   ├── config/         # DB, logger, Resend, Cloudinary
│   │   ├── controllers/    # Thin route handlers
│   │   ├── middleware/     # Auth, validation, rate limit, error
│   │   ├── repositories/   # Prisma data access
│   │   ├── routes/         # Express routers
│   │   ├── services/       # Business logic
│   │   ├── socket/         # Socket.IO handlers
│   │   └── utils/          # JWT, crypto, level utils
│   ├── prisma/
│   │   └── schema.prisma
│   └── .env.example
├── docker-compose.yml      # Local MySQL
└── README.md
```

---

## Tech Stack

| Layer | Technology | Cost |
|---|---|---|
| Frontend | React 18 + Vite + Tailwind CSS | Free |
| Backend | Node.js + Express + Socket.IO | Free |
| Database | MySQL via PlanetScale | Free |
| Auth | JWT + bcrypt | Free |
| Email | Resend (100/day) | Free |
| Avatars | Cloudinary (free tier) | Free |
| Music | YouTube IFrame API | Free |
| Charts | Chart.js + react-chartjs-2 | Free |
| Deployment | Vercel + Render | Free |

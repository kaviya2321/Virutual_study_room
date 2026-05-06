# Build Instructions — FocusHub

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | 20 LTS+ | Required for both client and server |
| npm | 10+ | Comes with Node.js 20 |
| Docker Desktop | Latest | For local MySQL via docker-compose |
| Git | Any | For cloning the repo |

## Environment Setup

### 1. Clone and enter the project

```bash
git clone <your-repo-url>
cd focushub
```

### 2. Configure server environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and fill in:
- `JWT_SECRET` — generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `RESEND_API_KEY` — from https://resend.com (free tier)
- `RESEND_FROM_EMAIL` — your verified sender email
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from https://cloudinary.com (free tier)
- `CLIENT_URL` — `http://localhost:5173` for local dev

### 3. Configure client environment

```bash
cd ../client
cp .env.example .env
```

Default values in `.env.example` work for local development — no changes needed.

## Build Steps

### Step 1: Start local database

```bash
# From focushub/ root
docker-compose up -d
```

Wait ~10 seconds for MySQL to be ready. Verify with:
```bash
docker-compose ps
# db should show "healthy"
```

### Step 2: Install server dependencies

```bash
cd server
npm install
```

### Step 3: Sync database schema

```bash
npx prisma db push
npx prisma generate
```

Expected output: `Your database is now in sync with your Prisma schema.`

### Step 4: Install client dependencies

```bash
cd ../client
npm install
```

### Step 5: Verify build (client production build)

```bash
npm run build
```

Expected output: `dist/` folder created, no errors. Bundle size warnings for large chunks are acceptable.

## Running Locally

### Start server (terminal 1)

```bash
cd server
npm run dev
# Server starts on http://localhost:5000
```

### Start client (terminal 2)

```bash
cd client
npm run dev
# Client starts on http://localhost:5173
```

Open http://localhost:5173 in your browser.

## Build Artifacts

| Artifact | Location | Description |
|---|---|---|
| Client production build | `client/dist/` | Static files for Vercel deployment |
| Prisma client | `server/node_modules/.prisma/` | Generated DB client |
| Server entry | `server/src/server.js` | Node.js entry point |

## Troubleshooting

### `prisma db push` fails
- Ensure Docker MySQL is running: `docker-compose ps`
- Check DATABASE_URL in `server/.env` matches docker-compose credentials
- Local URL: `mysql://focususer:focuspassword@localhost:3306/focushub`

### Port 3306 already in use
- Stop any local MySQL: `sudo service mysql stop` (Linux/Mac)
- Or change the port in `docker-compose.yml` and `DATABASE_URL`

### `npm install` fails on emoji-picker-react
- Ensure Node.js 20+: `node --version`
- Clear cache: `npm cache clean --force && npm install`

### Vite build fails
- Check all imports are correct (case-sensitive on Linux)
- Run `npm run build 2>&1 | head -50` to see first errors

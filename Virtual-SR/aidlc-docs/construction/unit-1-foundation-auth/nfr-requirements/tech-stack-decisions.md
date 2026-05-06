# Unit 1: Foundation & Auth — Tech Stack Decisions

## Backend

| Concern | Choice | Rationale |
|---|---|---|
| Runtime | Node.js 20 LTS | Free, widely supported on Render |
| Framework | Express.js 4.x | Minimal, flexible, huge ecosystem |
| ORM | Prisma 5.x | Type-safe, parameterized queries by default (SECURITY-05), free |
| Auth | jsonwebtoken 9.x | Industry standard JWT, free |
| Password hashing | bcryptjs 2.x | Pure JS bcrypt, no native deps, cost 12 |
| Input validation | express-validator 7.x | Declarative, chainable, free |
| Rate limiting | express-rate-limit 7.x | Simple, in-memory, free |
| Security headers | helmet 7.x | One-line SECURITY-04 compliance |
| CORS | cors 2.x | Standard Express CORS middleware |
| Logging | winston 3.x | Structured JSON logging, free |
| Email | resend 3.x | 100 emails/day free, simple API |
| Environment | dotenv 16.x | Standard .env loading |
| Crypto | Node.js built-in crypto | SHA-256 for reset tokens, no extra dep |

## Frontend

| Concern | Choice | Rationale |
|---|---|---|
| Framework | React 18 | Required by spec |
| Build tool | Vite 5.x | Fast HMR, optimized builds, free |
| Styling | Tailwind CSS 3.x | Required by spec, utility-first |
| Routing | React Router 6.x | Standard React routing, free |
| HTTP client | Axios 1.x | Interceptors for JWT injection, free |
| Animations | Framer Motion 11.x | Smooth animations, free |
| Forms | React Hook Form 7.x | Performant, minimal re-renders, free |
| Toasts | react-hot-toast 2.x | Lightweight, beautiful, free |
| Icons | Lucide React | Free, tree-shakeable SVG icons |

## Database

| Concern | Choice | Rationale |
|---|---|---|
| Database | MySQL 8 via PlanetScale | Free tier, serverless MySQL |
| Local dev DB | MySQL via Docker Compose | Free, matches production |
| Schema management | Prisma Migrate | Version-controlled migrations |

## Pinned versions (lock file committed)
All dependencies use exact versions in package.json. package-lock.json committed. (SECURITY-10)

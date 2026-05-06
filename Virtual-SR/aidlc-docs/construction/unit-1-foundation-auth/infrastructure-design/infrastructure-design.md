# Unit 1: Foundation & Auth — Infrastructure Design

## Infrastructure Services

| Logical Component | Actual Service | Tier | Cost |
|---|---|---|---|
| Frontend hosting | Vercel (Hobby) | Free | $0 |
| Backend hosting | Render (Free Web Service) | Free | $0 |
| Database | PlanetScale (Hobby) | Free | $0 |
| Email delivery | Resend | Free (100/day) | $0 |
| Local dev DB | MySQL 8 via Docker Compose | Local | $0 |

## Environment Variables

### Server (.env)
```
NODE_ENV=development
PORT=5000
DATABASE_URL=mysql://user:pass@host/focushub?connection_limit=5&sslaccept=strict
JWT_SECRET=<32-byte random hex>
JWT_EXPIRES_IN=7d
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=noreply@yourdomain.com
CLIENT_URL=http://localhost:5173
LOG_LEVEL=info
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

## Docker Compose (local development)
```yaml
version: '3.8'
services:
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpass
      MYSQL_DATABASE: focushub
      MYSQL_USER: focususer
      MYSQL_PASSWORD: focuspass
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```
Local DATABASE_URL: `mysql://focususer:focuspass@localhost:3306/focushub`

## Render Deployment Configuration
- **Service type**: Web Service
- **Runtime**: Node.js
- **Build command**: `cd server && npm install && npx prisma generate`
- **Start command**: `cd server && node src/app.js`
- **Health check path**: `/api/health`
- **Environment**: Set all server .env vars in Render dashboard
- **Free tier note**: Service sleeps after 15 min inactivity; first request has ~30s cold start

## Vercel Deployment Configuration
- **Framework preset**: Vite
- **Root directory**: `client`
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Environment**: Set VITE_API_URL and VITE_SOCKET_URL to Render service URL

## PlanetScale Configuration
- **Plan**: Hobby (free)
- **Region**: us-east-1 (closest to Render default)
- **Connection**: Use PlanetScale connection string with `?sslaccept=strict`
- **Prisma relation mode**: `"prisma"` (PlanetScale doesn't support foreign key constraints)
- **Migrations**: Use `prisma db push` for schema sync (PlanetScale Hobby doesn't support `prisma migrate`)

## Security Compliance Summary (SECURITY rules for this unit)

| Rule | Status | Notes |
|---|---|---|
| SECURITY-01 (Encryption at rest/transit) | Compliant | PlanetScale encrypts at rest; TLS enforced on all connections |
| SECURITY-02 (Access logging) | N/A | No load balancer or API gateway in free-tier setup |
| SECURITY-03 (App logging) | Compliant | Winston structured logging, no PII |
| SECURITY-04 (HTTP security headers) | Compliant | Helmet.js middleware |
| SECURITY-05 (Input validation) | Compliant | express-validator on all endpoints |
| SECURITY-06 (Least privilege) | N/A | No IAM policies — free-tier services |
| SECURITY-07 (Network config) | N/A | Managed by Render/Vercel/PlanetScale |
| SECURITY-08 (App access control) | Compliant | JWT middleware, CORS whitelist, IDOR checks |
| SECURITY-09 (Hardening) | Compliant | Generic errors, no default creds, Helmet |
| SECURITY-10 (Supply chain) | Compliant | package-lock.json committed, exact versions |
| SECURITY-11 (Secure design) | Compliant | Rate limiting, defense in depth |
| SECURITY-12 (Auth & credentials) | Compliant | bcrypt cost 12, JWT, brute-force protection, no hardcoded secrets |
| SECURITY-13 (Integrity) | N/A | No CDN-loaded scripts in this unit |
| SECURITY-14 (Alerting) | N/A | Free tier — no alerting infrastructure |
| SECURITY-15 (Exception handling) | Compliant | Global error handler, fail-closed, generic messages |

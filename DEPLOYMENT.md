# CppMaster — Deployment Guide

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 20 |
| npm | ≥ 10 |
| PostgreSQL | ≥ 15 |
| g++ | ≥ 12 (for compiler feature on API server) |

---

## 1. Clone & install

```bash
git clone https://github.com/YOUR_ORG/cpp-learning-platform.git
cd cpp-learning-platform
npm install
```

---

## 2. Configure environment variables

```bash
# Backend
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env — fill DATABASE_URL, JWT_SECRET, GOOGLE_* and SMTP_*

# Frontend
cp apps/web/.env.example apps/web/.env.local
# Edit apps/web/.env.local — fill NEXT_PUBLIC_API_URL
```

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 3. Database setup

```bash
cd apps/api
npx prisma migrate dev --name init   # development
# OR for production:
npx prisma migrate deploy
npx prisma generate
```

Seed initial courses/achievements (optional):
```bash
npx ts-node prisma/seed.ts
```

---

## 4. Run in development

```bash
# From the repo root — starts both Next.js and NestJS with hot reload
npm run dev
```

- Frontend: http://localhost:3000  
- API:      http://localhost:3001/api

---

## 5. Build for production

```bash
npm run build

# Start API
cd apps/api && node dist/main

# Start Next.js
cd apps/web && npm run start
```

---

## 6. Docker (recommended for production)

A `docker-compose.yml` example:

```yaml
version: '3.9'
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: cpp_platform
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  api:
    build: ./apps/api
    env_file: ./apps/api/.env
    depends_on:
      - db
    ports:
      - "3001:3001"

  web:
    build: ./apps/web
    env_file: ./apps/web/.env.local
    depends_on:
      - api
    ports:
      - "3000:3000"

volumes:
  pgdata:
```

---

## 7. Security checklist for production

- [ ] `JWT_SECRET` is at least 64 random bytes
- [ ] `DATABASE_URL` uses a limited-privilege DB user
- [ ] HTTPS enforced (use Nginx/Caddy/Vercel reverse proxy)
- [ ] `FRONTEND_URL` and `API_URL` set to production HTTPS domains
- [ ] SMTP credentials use a dedicated transactional email provider
- [ ] G++ installed on API server (or replace with Judge0 API for full sandboxing)
- [ ] Run API as non-root user in Docker
- [ ] Enable PostgreSQL SSL: `?sslmode=require` in DATABASE_URL
- [ ] Set up Prisma query logging and error alerting

---

## 8. Google OAuth setup

1. Go to https://console.cloud.google.com
2. Create a new project → **APIs & Services** → **Credentials**
3. Create **OAuth 2.0 Client ID** (Web application)
4. Authorised redirect URIs: `https://your-api-domain.com/api/auth/google/callback`
5. Copy Client ID and Secret into both `.env` files

---

## 9. Deployment platforms

| Service | Frontend | Backend |
|---------|----------|---------|
| **Vercel** | `apps/web` | ❌ (use Railway/Render) |
| **Railway** | ✅ | ✅ + PostgreSQL add-on |
| **Render** | ✅ | ✅ + PostgreSQL add-on |
| **AWS** | S3 + CloudFront | EC2 / ECS + RDS |

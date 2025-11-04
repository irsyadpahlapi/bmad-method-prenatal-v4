# Smart Prenatal Tracking App (MVP)

Mono-app for public web, admin web, and backend API using Next.js 14 + TypeScript + Tailwind.

## Features

- Public pages: Home, Register, Login, Dashboard, Generate, Measurements, Nutrition by date
- Admin pages: Dashboard, Food Items, Patients, Nutrition
- Backend API: auth, pregnancy, measurements, food-items, nutrition, notifications
- Rule-based nutrition planner (trimester-based calorie addition)
- PWA-ready

## Requirements

- Node.js >= 18
- PostgreSQL >= 15 (local or managed)

## Setup

1. Copy env

```bash
cp .env.example .env
```

2. Choose your mode in `.env`:
   - Dev without DB (recommended to start): `USE_MOCK_DATA=true` (no PostgreSQL needed)
   - With DB: set `USE_MOCK_DATA=false` and update `DATABASE_URL`
   - Always set `JWT_SECRET`
3. Install deps

```bash
npm install
```

4. If using database, run migrations and seed

```bash
npm run db:migrate
npm run db:seed
```

5. Start dev server

```bash
npm run dev
```

- Public web: http://localhost:3000
- Admin web: http://localhost:3000/admin (or `npm run dev:admin` on port 3001)

6. Seed test accounts (mock mode only)

```bash
curl http://localhost:3000/api/dev/seed
```

**Test Accounts:**

- **User**: `test@test.com` / `password123` (has pregnancy record)
- **Admin**: `admin@zaya.com` / `admin123`

## API Endpoints (MVP)

- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/pregnancy/:id`
- POST `/api/measurements`
- GET `/api/measurements?pregId=...`
- GET `/api/food-items`
- POST `/api/food-items` (admin)
- POST `/api/nutrition/generate`
- GET `/api/nutrition/:pregId?date=YYYY-MM-DD`
- POST `/api/notifications/subscribe`

## Notes

- In dev mock mode, backend uses in-memory data; restarting the server resets data.
- For demo, planner uses a simple rule-based generator. Replace with production logic later.
- Admin pages are lightweight and will be expanded with auth/role checks.
- Tailwind tokens match `frontendspec.tmpl.yaml` colors and spacing.

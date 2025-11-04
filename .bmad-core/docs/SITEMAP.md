# Sitemap — Smart Prenatal Tracking App

Dibuat dari: `.bmad-core/docs/PRD.md`
Versi: 0.1

## Public (User-facing)
- /                    — Landing / Marketing (opsional)
- /auth/register       — Registrasi (onboarding: name, email, password, EDD, allergies, preferences)
- /auth/login          — Login
- /onboarding          — Pregnancy setup wizard (create pregnancy record)
- /dashboard           — User Dashboard (summary: trimester, next reminder, daily checklist)
- /generate            — Generate nutrition plan (trigger UI untuk POST /api/nutrition/generate)
- /nutrition/:date     — Nutrition plan detail untuk tanggal tertentu
- /measurements        — Measurements history
- /measurements/new    — Tambah measurement (date, weight, notes)
- /profile             — User profile & pregnancy settings (edit EDD, allergies, preferences)
- /notifications       — Reminder settings (local/web push preferences)
- /help / /faq         — Health disclaimers & sumber

## Admin / Clinical
- /admin               — Admin dashboard / summary (total users, plans generated)
- /admin/patients      — List patient pregnancies (view/edit)
- /admin/patients/:id  — Patient detail & measurements
- /admin/food-items    — Manage food database (CRUD)
- /admin/nutrition     — Nutrition plans management / audit
- /admin/settings      — App-wide settings (sources, reminders config)

## Static / Legal
- /terms
- /privacy
- /about

## API Endpoints (MVP)
- POST  /api/auth/register           — register user
- POST  /api/auth/login              — login
- GET   /api/pregnancy/:id           — get pregnancy details
- POST  /api/measurements            — create measurement
- GET   /api/measurements?pregId=..  — list measurements
- GET   /api/food-items              — list food items (seed DB)
- POST  /api/food-items              — create food item (admin)
- POST  /api/nutrition/generate      — generate nutrition plan (rule-based)
- GET   /api/nutrition/:pregId?date= — retrieve saved plan
- POST  /api/notifications/subscribe — subscribe to reminders (optional)

## Routing notes / priorities
- High priority (MVP): `/auth/*`, `/onboarding`, `/dashboard`, `/generate`, `/nutrition/:date`, `/measurements` endpoints.
- Admin routes untuk manajemen food DB dan review plan dapat ditunda ke sprint berikutnya.
- Rancang PWA-friendly routing, pertimbangkan caching offline untuk `/dashboard` dan `/nutrition/:date`.

## Suggested sitemap metadata (opsional)
- changefreq:
  - dashboard, nutrition/:date: daily
  - auth, onboarding: monthly
  - admin pages: weekly
- priority:
  - dashboard: 1.0
  - generate/nutrition: 0.9
  - measurements: 0.7
  - admin: 0.6

---
File ini dibuat secara otomatis dari `PRD.md`. Jika ingin saya commit file ini ke git, export ke XML/JSON, atau sesuaikan untuk i18n, beri tahu saya.

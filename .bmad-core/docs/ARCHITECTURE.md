# Architecture — Smart Prenatal Tracking App

Versi: 0.1
Tanggal: 2025-10-21
Penulis: otomatis (dari `PRD.md` + `FRONTEND_SPEC.md`)

Dokumen ini merangkum arsitektur teknis tingkat tinggi untuk MVP Smart Prenatal Tracking App. Tujuan: memberi panduan implementasi untuk frontend (Next.js) dan backend (Next API / Node.js), pola integrasi AI opsional, data flow, deployment, dan kekhawatiran keamanan & monitoring.

## 1. Ringkasan arsitektur (high-level)

- Pengguna (browser / PWA) → Frontend (Next.js + TypeScript + Tailwind)
- Frontend berbicara ke Backend API (Next.js API routes atau Node/Express) untuk operasi CRUD dan planner
- Backend mengakses Database (prototype: SQLite/JSON; prod: PostgreSQL)
- Background worker / scheduled job (cron) untuk reminder, cleanup, dan job LLM (opsional)
- Optional: LLM service (OpenAI) untuk augmentation (penjelasan rekomendasi)
- Notifikasi: Push (browser / FCM) atau fallback email/SMS via provider (SendGrid/Twilio)

ASCII overview:

  [User Browser / PWA]
           |
           v
    [Next.js Frontend]  <-- CDN (static assets)
           |
   REST/JSON | GraphQL
           v
    [Backend API (Next/Node)]
      |      |       \
      |      |        \---> [LLM Service (OpenAI)] (optional)
      |      v
      |   [Background Worker / Scheduler]
      v
  [Database: SQLite (dev) / PostgreSQL (prod)]
      |
      v
  [Storage: object store for images, PDFs] (S3)


## 2. Komponen & tanggung jawab

2.1 Frontend (Next.js + TypeScript)
- Rendering: hybrid (SSG for marketing/landing; CSR/SSR untuk dashboard & plan)
- PWA: service worker untuk caching dashboard & plan
- State: React Query / SWR untuk data; localStorage untuk checklist offline
- Assets: next/image, responsive images

2.2 Backend API (Next.js API routes / Node + TypeScript)
- Auth endpoints: register/login (JWT or NextAuth)
- Pregnancy, measurements, food-items, nutrition/generate
- Planner: wrapper yang memanggil rule-based engine untuk menghitung plan
- Persistence: transactional writes to DB + simple audit logs

2.3 Rule-based Planner (core module)
- Input: pregnancy info (trimester), preferences, allergies, date
- Output: plan: meals[], total_calories
- Implementasi: deterministic algorithm in TypeScript; configurable rule table (trimester calorie additions, macro ratios)
- Optional LLM augmentation: call LLM only to generate human-readable explanations or substitutions; cache LLM responses

2.4 Background Worker & Scheduler
- Purpose: reminders dispatch, cleanup, scheduled exports, LLM batch jobs
- Implementation: lightweight worker (node + BullMQ/Redis) or serverless scheduled functions (Cloud Scheduler + Cloud Run)

2.5 Database & Storage
- Dev: SQLite or JSON file for quick prototype
- Prod: PostgreSQL for relational integrity
- Object storage (S3/GCS) for images, exported PDFs

2.6 Notifications
- Browser push via Push API & service worker (PWA) + push subscription stored in DB
- Fallback email via provider (SendGrid) for critical reminders


## 3. Data model (mapping singkat)
- users(id, name, email, password_hash, created_at)
- pregnancies(id, user_id, edd, start_date, trimester, metadata)
- measurements(id, pregnancy_id, date, weight, notes, created_at)
- food_items(id, name, calories, protein, fat, carbs, vitamins_json)
- nutrition_plans(id, pregnancy_id, date, meals_json, total_calories, created_at)
- reminders(id, pregnancy_id, type, scheduled_at, status)
- notifications(id, user_id, channel, payload_json, status)


## 4. Sequence flows (utama)

4.1 Onboarding (user creates pregnancy)
- User -> Frontend: submit onboarding form (name, EDD, allergies, preferences)
- Frontend -> API: POST /api/auth/register (or login) + POST /api/pregnancy
- API -> DB: create user, create pregnancy
- API -> Frontend: 201 created, redirect to dashboard

4.2 Generate nutrition plan (happy path)
- User -> Frontend: click Generate (date, options)
- Frontend -> API: POST /api/nutrition/generate {pregnancy_id, date, preferences}
- API -> Planner module: compute plan (rule-based)
- Planner -> API: return plan
- API -> DB: save nutrition_plans (optional) and return payload to frontend
- Frontend: render plan; offer Save / Download PDF

4.3 Checklist sync & offline support
- User toggles checklist offline -> frontend persists to localStorage + marks change
- When online, frontend syncs changes to API (PATCH /api/measurement or /api/checklist)
- API validates and persists; returns consolidated state


## 5. Integration points & API
- External: OpenAI (LLM) — optional; S3/GCS for storage; SendGrid/Twilio for emails/SMS; Push provider or direct Web Push.
- Internal: Rule-based planner module (TS) — pure function + configurable rule set file (YAML/JSON) to allow domain updates without code changes.


## 6. Security & privacy
- Authentication: JWT or NextAuth; secure cookie flags (HttpOnly, Secure, SameSite)
- Authorization: ensure users can only access own pregnancies and plans
- Data encryption: at rest (database level) and in transit (HTTPS/TLS)
- PII minimization: store only necessary personal data; separate PHI (health) fields with stricter access controls
- Audit & logging: write access logs for plan generation and profile updates
- GDPR/PDPA readiness: data export & delete endpoints for users


## 7. Scalability & operational concerns
- Start small: single node + managed Postgres. For reminders and heavy background jobs, add Redis + worker pool (BullMQ)
- Stateless API nodes behind load balancer; sessions via JWT or centralized session store
- Use read replicas for heavy read loads if needed (e.g., analytics)
- Caching: CDN for static assets and HTTP caching for public pages; use Redis for frequent reads (food_items)


## 8. Observability & monitoring
- Logs: structured logs (JSON) to central logging (Datadog/ELK/Cloud Logging)
- Metrics: instrument key metrics (requests, errors, plan generation time, queue length)
- Tracing: distributed tracing (OpenTelemetry) to debug planner latency and LLM calls
- Alerts: set alerts for high error rate and worker queue backlog


## 9. CI/CD & deployment
- Repo structure: mono-repo or separate repos; prefer single repo with frontend and backend packages for MVP
- CI: run lint, typecheck, unit tests, build preview
- CD: deploy frontend static/SSR to Vercel or Netlify; backend to Vercel Serverless Functions or Node container on Cloud Run / ECS
- Migration: use a simple migration tool (knex, prisma, or TypeORM migrations)


## 10. Operational runbook (short)
- Staging: deploy each PR to preview environment
- Backups: nightly DB backups; export nutrition_plans and measurements
- Runbook items: (1) restore DB, (2) re-run missed reminders (re-enqueue), (3) revoke compromised tokens


## 11. Recommendations & next steps
- Implement rule-based planner as a standalone TypeScript module with unit tests and a JSON ruleset file (trimester additions, macro ratios)
- Start with Postgres for prod; use SQLite for local dev only
- Implement reminders as scheduled jobs in a worker (BullMQ + Redis) or serverless cron
- Add caching for food_items and heavy static lists
- Add privacy & legal review before any LLM or clinical claims


---
Dokumen ini dimaksudkan sebagai panduan implementasi awal. Jika Anda ingin, saya bisa:
1) Generate IaC (Cloud Run / ECS) + docker-compose dev setup.
2) Implement skeleton repo (monorepo) with frontend and backend starters wired.
3) Produce UML sequence diagrams (PNG/SVG) untuk flows utama.

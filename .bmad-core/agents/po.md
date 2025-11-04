# PO: Timeline Development - Smart Prenatal Tracking App

Dokumen ini merinci timeline pengembangan dari fase desain sampai testing untuk MVP yang didefinisikan di `PRD.md`.

Asumsi singkat:
- Tim minimal: 1 Product Owner (PO), 1 Designer (UX/UI), 2 Frontend Dev (React/Next.js), 1 Backend Dev (Node/TS), 1 QA/Tester.
- Waktu sprint berbasis minggu kerja (5 hari kerja). Estimasi waktu bersifat konservatif untuk tim kecil.
- Fokus deliverable MVP: auth/profile, pregnancy record, measurements, rule-based nutrition planner, dashboard, reminders, seed food DB, API endpoints.

Ringkasan timeline (8 minggu):
- Sprint 0 — Discovery & Design (1 minggu)
- Sprint 1 — Core Auth & Data Model + Basic UI (2 minggu)
- Sprint 2 — Rule-based Planner + Seed DB + API (2 minggu)
- Sprint 3 — UI Polish, Reminders, Integrasi & E2E Flows (2 minggu)
- Sprint 4 — Stabilisasi, Testing, Bugfix, Release Prep (1 minggu)

Detail per minggu / sprint

Sprint 0 — Discovery & Design (minggu 1)
Tujuan: Menyelesaikan requirement detail, wireframes, arsitektur data minimal, dan prototipe klik sederhana.
Durasi: 1 minggu
Peran: PO, Designer, FE/BE lead (input arsitektur)
Deliverables:
- Dokumen requirement terperinci (update `PRD.md` bila perlu).
- Wireframes untuk: onboarding, dashboard, generate plan, measurement input, plan detail.
- Clickable prototype (Figma / penjelasan interaksi).
- Data model awal dan daftar API yang diperlukan (auth, pregnancy, measurements, food-items, nutrition/generate).
Kriteria penerimaan:
- PO menyetujui wireframes & prototipe klik.
- FE/BE sepakat dengan model data dan API contract (request/response example).

Sprint 1 — Core: Auth, Profile & Data Model + Basic UI (minggu 2–3)
Tujuan: Implementasi autentikasi dasar, profil kehamilan, measurement input, dan UI dasar (dashboard + flows).
Durasi: 2 minggu
Peran: PO, FE x2, BE x1, Designer (support)
Deliverables:
- Backend: endpoint register/login, CRUD user, CRUD pregnancy record, endpoint measurements POST/GET.
- Frontend: pages untuk register/login, onboarding pregnancy setup, dashboard skeleton, measurement form.
- DB prototype: SQLite file atau JSON data store dengan seed user (dev env).
- Basic tests: unit tests auth + integration smoke for API endpoints.
Kriteria penerimaan:
- User dapat register & login (autentikasi bekerja end-to-end).
- User dapat membuat pregnancy record (EDD, start_date) dan menambah measurement.
- API dasar tersedia dan terdokumentasi (OpenAPI minimal atau README API).

Sprint 2 — Rule-based Planner + Seed Food DB + API (minggu 4–5)
Tujuan: Implementasi engine rule-based untuk generate nutrition plan dan penyediaan seed food DB.
Durasi: 2 minggu
Peran: PO, BE, FE, Designer (review output UI)
Deliverables:
- Backend: module rule-based planner (TypeScript), endpoint POST /api/nutrition/generate.
- Data: seed food_items dataset (CSV/JSON) dengan set contoh 100 item makanan bernutrisi dasar.
- Frontend: UI untuk Generate Plan dan Plan Detail (menampilkan meals, total_calories).
- Integration tests: generate-plan flow test (API + sample request)
Kriteria penerimaan:
- API /api/nutrition/generate mengembalikan plan yang valid (total_calories terhitung, meals array non-empty) untuk request sample.
- PO & Designer menyetujui tampilan plan di UI (readability, substitusi sederhana ditampilkan).

Sprint 3 — UI Polish, Reminder, Integrasi & E2E Flows (minggu 6–7)
Tujuan: Polishing UI/UX, implementasi reminder lokal/web push, integrasi end-to-end flows.
Durasi: 2 minggu
Peran: PO, FE x2, BE x1, QA, Designer
Deliverables:
- Frontend polish: responsive layout, checklist daily, plan UX improvements.
- Reminder: basic push/local reminders (service worker for PWA or browser notifications) + backend schedule hook (optional simple cron/emulator).
- E2E flows: onboarding → generate plan → view plan → add measurement → reminder receives trigger.
- Accessibility & basic performance checks.
Kriteria penerimaan:
- Daily checklist & reminder bekerja pada browser PWA (atau simulated environment).
- E2E happy-path berhasil pada QA (no critical bugs blocking flow).

Sprint 4 — Stabilisasi, Testing, Bugfix, Release Prep (minggu 8)
Tujuan: Menyelesaikan testing, perbaikan bug, dokumentasi release, dan deployment staging.
Durasi: 1 minggu
Peran: PO, FE, BE, QA
Deliverables:
- Test matrix: unit tests, integration tests, E2E tests passing (minimal smoke).
- Bug fixes kritikal dan mayor.
- Deployment ke staging (Docker/hosted) + runbook sederhana untuk release.
- Final checklist security & privacy (disclaimer ready, data encryption notes for prod).
Kriteria penerimaan:
- Semua acceptance criteria utama dari PRD terpenuhi.
- No critical/blocker bugs on staging.

Testing Plan (terperinci)
- Unit tests: coverage pada core modules (auth, planner logic, DB helpers). Tujuan: minimal 60% pada modul penting.
- Integration tests: test endpoints utama (auth, pregnancy, measurements, nutrition/generate) menggunakan test DB.
- E2E tests: automated happy-path (Cypress/Playwright) — onboarding → generate plan → view plan.
- Manual QA: exploratory testing pada device mobile & desktop; verifikasi reminders & PWA installation.
- Security review: checklist untuk storage enkripsi, HTTPS, dan privacy messaging.

Risiko, Mitigasi & Kontinjensi waktu
- Risiko: Ketergantungan validasi medis untuk aturan nutrisi.
	- Mitigasi: gunakan aturan konservatif, label "Untuk referensi" dan siapkan rencana validasi dengan tenaga kesehatan (PO action item).
- Risiko: Push notification / service-worker complexity.
	- Mitigasi: implementasikan fallback (email/local browser reminders) dan tandai sebagai fitur progresif.
- Risiko: Over-scope feature LLM.
	- Mitigasi: tunda LLM ke post-MVP, gunakan caching & sampling saat uji coba.

Estimation summary (tim kecil: 1PO, 1DES, 2FE, 1BE, 1QA)
- Total calendar: ~8 minggu (2 bulan) untuk MVP minimal.
- Person-weeks (kasar): ~8 * 5 * 5 = 200 person-days membagi antar peran — catatan: ini adalah estimasi high-level; sesuaikan dengan kapasitas tim nyata.

Deliverables checklist (untuk sprint planning / kanban)
- [ ] Wireframes & clickable prototype
- [ ] API contract (docs)
- [ ] Auth + profile endpoints + UI
- [ ] Measurements endpoints + UI
- [ ] Seed food DB (JSON)
- [ ] Rule-based planner module + endpoint
- [ ] Generate Plan UI + Plan detail
- [ ] Reminder implementation (basic)
- [ ] Tests: unit, integration, E2E
- [ ] Deployment to staging + release notes

Next actions PO
1. Konfirmasi prioritas artefak (scaffold / DB schema / engine / user stories).
2. Pilih tooling untuk testing E2E (Cypress / Playwright) dan PWA approach (service worker atau fallback).
3. Jika setuju, saya dapat: membuat backlog (user stories) dan mem-breakdown tugas mingguan ke issue (GitHub/GitLab) untuk sprint 0.

---
File ini disimpan di `.bmad-core/agents/po.md` — beri tahu saya jika mau saya commit ke git dan/atau buatkan issue otomatis dari checklist di atas.

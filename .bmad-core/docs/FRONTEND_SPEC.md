# Frontend Specification — Smart Prenatal Tracking App

Versi: 0.1
Tanggal: 2025-10-21
Penulis: otomatis (dari `PRD.md` + desain Beranda.png)

Ringkasan singkat
- Tujuan: Menyediakan spesifikasi frontend untuk MVP (halaman Beranda + komponen inti) yang akan diimplementasikan menggunakan Next.js + TypeScript + Tailwind CSS (PWA-ready).
- Ruang lingkup dokumen: halaman Beranda (landing/dashboard), komponen UI, flows utama, kontrak API yang diperlukan frontend, aksesibilitas, performa, testing, dan acceptance criteria.

1) Target dan platform
- Platform target: Web responsif (desktop, tablet, mobile). PWA-ready (instalasi & offline caching dasar untuk dashboard dan halaman plan).
- Tech stack rekomendasi: Next.js + TypeScript + Tailwind CSS, React Query / SWR untuk data fetching, Workbox atau Next built-in for PWA, Vercel atau Node.js host.

2) Halaman & routing (MVP)
- / (Beranda) — hero, fitur, benefit list, CTA, testimonials, footer.
- /auth/register — (onboarding minimal) — form registrasi.
- /auth/login — form login.
- /onboarding — pregnancy setup wizard (EDD, allergies, preferences).
- /dashboard — ringkasan kehamilan (trimester, next reminder, daily checklist, quick actions).
- /generate — page/modal untuk generate nutrition plan (input dan hasil).

Catatan: Untuk MVP awal fokuskan pada halaman Beranda statis dan komponen UI; data-driven render akan ditambahkan di sprint berikutnya.

3) Layout & Design Tokens
- Container: max-width 1100px, horizontal padding 16px.
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48
- Colors:
  - primary: #2563EB (blue)
  - accent: #0EA5A4 (teal)
  - bg: #F3F6FB
  - surface: #FFFFFF
  - neutral/muted: #6B7280
- Typography:
  - Headline: Inter / 48–32–24 scale
  - Paragraph: 16px / line-height 1.5

4) Komponen UI (peran & props)
- Header
  - Props: user? (optional), links: Link[]
  - Behavior: responsive nav; show login/cta when not auth
- Hero
  - Props: title, subtitle, primaryCTA, secondaryCTA, heroImage
  - Behavior: responsive image (next/image), CTA focus
- Card
  - Generic card with header, body, footer actions
  - Reused for features, plan item, stats
- Buttons
  - Variants: primary, ghost, outline
  - Accessibility: aria-label, focus state
- Checklist
  - Item: label, checked, onToggle
  - Persist to local then sync to server
- PlanResult (Nutrition Plan)
  - Props: date, totalCalories, meals: Meal[]
  - Actions: save plan, download PDF, request substitution
- Modal
  - Reusable modal for Generate Plan input and confirmation

5) State management & data fetching
- Use React Query (recommended) or SWR for server state, caching, optimistic updates for checklist toggle.
- Local UI state: React useState/useReducer for forms and modals.
- Persisted storage: localStorage for offline checklist cache; sync queue when online.

6) API Contracts (frontend view)
Note: Endpoint names per PRD. All responses are JSON; use standard HTTP statuses.

- POST /api/auth/register
  - Request: { name, email, password, edd?, allergies?: string[], preferences?: string[] }
  - Response 201: { id, name, email, token }

- POST /api/auth/login
  - Request: { email, password }
  - Response 200: { token, user }

- GET /api/pregnancy/:id
  - Response: { id, user_id, edd, start_date, trimester }

- POST /api/measurements
  - Request: { pregnancy_id, date, weight, notes? }
  - Response 201: created measurement

- GET /api/food-items
  - Response: [ { id, name, calories, protein, fat, carbs, vitamins } ]

- POST /api/nutrition/generate
  - Request: { pregnancy_id, date, preferences?, allergies? }
  - Response 200: { plan_id, pregnancy_id, date, total_calories, meals: [{name, calories, portions, notes}] }

7) Accessibility (a11y)
- WCAG baseline: aim AA contrast and keyboard navigability.
- Semantic markup: use <header>, <main>, <nav>, <section>, <button>, <form>, and ARIA where needed.
- Focus management: when opening modal set focus to first input and trap focus.
- Buttons & links must have discernible labels and 44x44px tappable targets on mobile.

8) Performance & SEO
- SSR for landing/hero for SEO (Next.js getStaticProps for marketing content).
- Lazy load heavy images and use next/image with proper sizes and remotePattern if external.
- Critical CSS via Tailwind JIT; keep JS bundle small; defer analytics.

9) PWA & Offline
- Service worker (Next/PWA plugin) to cache dashboard and last generated plan for offline view.
- Offline fallback: allow checklist toggling offline and queue sync.

10) Internationalization (i18n)
- Start with Bahasa Indonesia default; design strings via i18next or Next.js i18n routing for future EN support.

11) Testing strategy
- Unit tests: Jest + React Testing Library for components (Button, Hero, Checklist).
- Integration: tests for API flows (register/login -> onboarding -> generate sample plan) using msw (mock service worker).
- E2E: Playwright or Cypress for main flows (onboarding -> generate -> view plan) on staging.

12) Acceptance Criteria (Frontend)
- AC-UI-001: Homepage renders hero, CTA buttons, feature cards, and four-number benefits consistent with provided design.
- AC-UI-002: Buttons and links accessible via keyboard; aria-labels present for interactive controls.
- AC-UI-003: Generate Plan modal opens and submits to `/api/nutrition/generate` (integration stub) and displays returned meals.
- AC-UI-004: Checklist toggles persist locally and reflect UI state after page reload.

13) Assets & Images
- Hero artwork: provide 1x, 2x, and web-optimized (webp) versions.
- Icons: use an icon set (Heroicons or similar) as React components.
- Fonts: Inter or system font stack; include variable font if available.

14) Deliverables & File Layout
- Recommended repo structure (frontend):
  - /components  (ui atoms/molecules)
  - /pages       (Next.js routes)
  - /styles      (tailwind config / global css)
  - /lib         (api clients, hooks)
  - /public      (images, icons)

15) KPI instrumentation
- Track: onboarding completion, generate-plan clicks, daily checklist completions, DAU/MAU.
- Use lightweight analytics (Plausible / PostHog / GA4) with disable for privacy mode.

16) Timeline (for frontend tasks only)
- Week 1: Setup repo + design tokens + homepage static implementation (SSR for hero)
- Week 2: Auth pages + onboarding skeleton + measurements UI
- Week 3: Implement planner UI + API integration (stubs) + local caching
- Week 4: Reminders UI + PWA + testing + polish

17) Handoff notes for engineers
- Provide sample API JSON payloads for each endpoint (use PRD examples).
- Provide Figma link or design tokens (colors/spacing/typography) before implementation.
- Mark components intended to be purely presentational vs data-connected.

---
File ini dibuat berdasarkan `PRD.md` dan asset desain beranda. Jika ingin, saya bisa:
1) Generate the front-end scaffold (Next.js + Tailwind) with the folder structure above.
2) Create component ticket list (user stories) and break down into issues.
3) Export a Figma starter file or provide CSS/Tailwind token mappings.

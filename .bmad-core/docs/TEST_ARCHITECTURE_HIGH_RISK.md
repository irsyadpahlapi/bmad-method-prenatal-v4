# Test Architecture — High-Risk Areas

Versi: 0.1
Tanggal: 2025-10-21
Scope: Early test architecture input focused on high-risk areas identified from `ARCHITECTURE.md`.

Tujuan singkat
- Identifikasi area berisiko tinggi (safety, privacy, correctness) dan definisikan strategi pengujian untuk mitigasi sebelum MVP release.

High-Risk Areas (summary)
1) Nutrition Planner correctness (clinical rules)
2) Data privacy & authentication (PII / PHI protection)
3) Reminder & notification delivery reliability
4) Offline sync (checklist) and eventual consistency
5) External integrations (LLM calls, email/SMS providers)

For each area: risk description, test objectives, test types, acceptance criteria, automation target, and sample test cases.

1) Nutrition Planner correctness (clinical rules)
- Risk: Incorrect calorie/macro calculation or invalid meal combinations could present misleading guidance to users.
- Test objectives:
  - Ensure planner applies trimester rules and macro ratios correctly.
  - Ensure allergies and preferences are respected (no forbidden items in meals).
  - Validate edge cases (extreme EDD dates, missing data).
- Test types:
  - Unit tests for planner functions with deterministic rule sets.
  - Property-based tests (generate random inputs and validate invariants like total_calories bounds).
  - Integration tests: end-to-end generate -> save flow using test DB.
  - Clinical review test: sample plans reviewed by domain expert (manual acceptance).
- Acceptance criteria:
  - Unit tests cover key rules; all tests pass on CI.
  - For sample inputs, generated total_calories match expected within tolerance (±5%).
  - No meals include items flagged in allergies.
- Automation target: unit & integration automated in CI; clinical review as manual gate before production.
- Sample test case:
  - Input: trimester=3, base_cal=1800, allergies=[peanut], preferences=[vegetarian]
  - Expect: total_calories ≈ 1800 + 452; meals exclude peanut-containing items.

2) Data privacy & authentication (PII / PHI protection)
- Risk: Data breach or improper authorization exposing PHI.
- Test objectives:
  - Validate authentication flows (register/login) and token/session handling.
  - Ensure endpoints require proper auth and return 401/403 when unauthorized.
  - Validate encryption at rest for sensitive fields in production setup (review config & migration scripts).
- Test types:
  - Integration tests for auth endpoints using test users.
  - Penetration test checklist for common auth flaws (injection, weak password policies, token leakage).
  - Automated scan for sensitive data in logs and backups.
- Acceptance criteria:
  - Auth endpoints enforce password policy; tokens expire; protected endpoints reject unauthorized calls.
  - No sensitive data found in logs during CI runs.
- Automation target: integration tests in CI; periodic pen-test scheduled before prod.

3) Reminder & notification delivery reliability
- Risk: Reminders not delivered or duplicated causing missed medication/vitamin intake.
- Test objectives:
  - Confirm scheduled reminders are enqueued and dispatched at correct times.
  - Validate idempotency and de-duplication logic to prevent duplicate notifications.
  - Validate fallback mechanisms (email/SMS) when push fails.
- Test types:
  - Integration tests with worker emulator (mock queue + mock push provider).
  - End-to-end smoke tests that simulate scheduling and delivery within compressed time windows.
  - Load tests for worker queue under expected volume.
- Acceptance criteria:
  - 99% reminder delivery success in staging simulation; de-duplication works.
  - Fallback channels triggered on push failure in test scenarios.
- Automation target: integration + load tests in pipeline; monitoring with alerts in production.

4) Offline sync (checklist) and eventual consistency
- Risk: Data loss, inconsistent checklist state, or sync conflicts leading to incorrect tracking.
- Test objectives:
  - Verify local changes persist across reloads and synchronize to server when online.
  - Ensure conflict resolution strategy is deterministic (last-write-wins or merge rules).
  - Validate data integrity under flaky network conditions.
- Test types:
  - Integration tests using network throttling & simulated offline mode (Puppeteer/Playwright).
  - Property-based tests for sync queue ordering and replay.
- Acceptance criteria:
  - Checklist changes made offline appear in UI after sync without duplication or loss.
  - Conflict scenarios handled according to spec (documented behavior).
- Automation target: E2E tests covering offline scenarios in CI with emulation.

5) External integrations (LLM calls, email/SMS providers)
- Risk: Cost spikes, latency, incorrect output (LLM hallucination), provider downtime.
- Test objectives:
  - Validate LLM calls are rate-limited and cached; ensure deterministic fallback when unavailable.
  - Validate provider error handling and retry/backoff strategies.
  - Validate content moderation / disclaimers for LLM responses.
- Test types:
  - Integration tests with mocked LLM endpoints and simulated errors.
  - Chaos tests for provider downtime and circuit breaker behavior.
- Acceptance criteria:
  - LLM calls cached and below cost thresholds for sampled traffic in staging.
  - System degrades gracefully when provider unavailable (show cached/non-LLM explanation).


Cross-cutting concerns
- Test data management: use isolated test DB instances; seed reproducible datasets for planner tests.
- CI policy: run unit tests and planner property tests on every PR; run integration and E2E tests on main branch.
- Test environments: staging environment should mirror prod (managed Postgres, Redis for workers).
- Observability: instrument tests to emit metrics (planner latency distribution, reminder queue length)


Deliverables & next steps
1. Implement unit tests for planner with coverage gate (start with 80% on planner module).
2. Add integration tests for auth and generate-plan flow using msw or test API server.
3. Create E2E offline sync tests using Playwright emulation.
4. Schedule security checklist & pen-test before production rollout.

---
Dokumen ini ditulis sebagai early input untuk test architects dan QA leads. Jika ingin, saya bisa:
1) Generate test skeletons (Jest + RTL) for planner & auth.
2) Create Playwright test scenarios for offline sync & reminders.
3) Translate acceptance criteria to automated CI jobs and failure thresholds.

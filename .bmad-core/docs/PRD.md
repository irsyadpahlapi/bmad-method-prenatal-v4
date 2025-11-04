# PRD: Smart Prenatal Tracking App

Versi: 0.1
Tanggal: 2025-10-17
Penulis: otomatis (dari `docs/idea.md` + `analyst.md`)

## 1. Ringkasan Proyek
- Nama produk: Smart Prenatal Tracking App
- Tujuan: Membantu ibu hamil memantau perkembangan janin dan memenuhi kebutuhan nutrisi harian melalui rekomendasi rencana makan yang dikustom per trimester.
- Nilai utama: monitoring sederhana + rekomendasi nutrisi yang praktis + pengingat untuk meningkatkan kepatuhan pengguna.

## 2. Tujuan Bisnis & Sasaran
- Meningkatkan kepatuhan nutrisi harian bagi ibu hamil.
- Mencapai 10% konversi onboarding → generate plan dalam 3 bulan pertama peluncuran MVP.
- Menyediakan produk prototipe yang dapat divalidasi oleh tenaga kesehatan untuk akurasi nutrisi.

## 3. Target Pengguna & Persona
- Primary: Ibu hamil (usia kehamilan 1–40 minggu) — butuh panduan nutrisi praktis dan pelacakan sederhana.
- Secondary: Pasangan/keluarga yang membantu, serta bidan/dokter yang ingin memantau pasien.

## 4. Masalah yang Diselesaikan
- Banyak aplikasi saat ini hanya mencatat data (mis. berat badan) tanpa memberikan saran nutrisi atau substitusi makanan.
- Pengguna membutuhkan rekomendasi yang relevan terhadap trimester, preferensi, dan alergi.

## 5. Ruang Lingkup MVP (Fitur Utama)
Fitur utama yang akan dikirim pada MVP:
- Autentikasi & profil pengguna (nama, EDD, alergi, preferensi makanan)
- Setup kehamilan / pregnancy record (EDD, tanggal mulai)
- Input dan penyimpanan measurement sederhana (berat badan, tanggal)
- Nutrition Planner (rule-based) yang menghitung kebutuhan kalori tambahan per trimester dan menghasilkan rencana makan harian sederhana
- Dashboard ringkasan trimester + checklist nutrisi harian (daily checklist)
- Reminder dasar (local/web push) untuk vitamin/checklist
- Penyimpanan prototype: SQLite atau JSON (untuk cepat), arah produksi: PostgreSQL

## 6. Acceptance Criteria (Kriteria Penerimaan)
- User dapat mendaftar, login, dan menyimpan profil kehamilan.
- Backend menghasilkan plan nutrisi harian berdasarkan aturan sederhana (trimester + preferensi/allergies).
- User menerima reminder harian untuk checklist nutrisi.
- Terdapat endpoint API dasar: auth, pregnancy, measurements, food-items, nutrition/generate.

## 7. Fitur Roadmap (Setelah MVP)
- Integrasi LLM untuk menjelaskan rekomendasi dan memberi substitusi makanan saat perlu (opsional, biaya-aware).
- Grafik perkembangan (berat) dan ekspor laporan PDF untuk konsultasi.
- Panel klinis untuk bidan/dokter (view pasien, export data).
- Integrasi appointment / telemedicine.

## 8. Arsitektur Teknis (High-level)
- Frontend: Next.js + TypeScript + Tailwind (web + PWA) — alternatif React Native untuk mobile native.
- Backend: Next.js API routes atau Node.js/Express + TypeScript.
- Database: prototype menggunakan SQLite/JSON; production: PostgreSQL.
- Auth: NextAuth atau JWT.
- AI: OpenAI/LLM hanya untuk augmentation—planner inti tetap rule-based.

## 9. Data Model Singkat (Entitas Inti)
- users: id, name, email, password_hash
- pregnancies: id, user_id, edd, start_date, trimester
- measurements: id, pregnancy_id, date, weight, blood_pressure?, notes
- food_items: id, name, calories, protein, fat, carbs, vitamins(json)
- nutrition_plans: id, pregnancy_id, date, meals(json), total_calories

## 10. Spesifikasi API (Ringkas)
- POST /api/auth/register — register user (req: name,email,password,edd,allergies,preferences)
- POST /api/auth/login — login
- GET /api/pregnancy/:id — ambil rincian kehamilan
- POST /api/measurements — simpan measurement
- GET /api/food-items — list makanan dari seed DB
- POST /api/nutrition/generate — generate plan harian (rule-based)

## 11. User Flow Utama
1. Onboarding: user mendaftar dan mengisi profil kehamilan (EDD, alergi, preferensi)
2. Dashboard: user melihat ringkasan trimester dan tombol "Generate Plan"
3. Generate Plan: server menghitung kebutuhan kalori & memilih kombinasi makanan → menampilkan plan harian
4. Tracking: user mengisi measurement harian; data disimpan
5. Reminder: sistem mengirim pengingat harian untuk checklist

## 12. Requirement Fungsional (Contoh, terperinci)
- RF-001: User dapat membuat akun dan login (email + password).
- RF-002: User dapat membuat satu atau lebih pregnancy record, menyimpan EDD dan start_date.
- RF-003: User dapat menambahkan measurement (date, weight, optional notes).
- RF-004: Sistem menyediakan endpoint untuk men-generate nutrition plan berdasarkan: usia kehamilan (trimester), target kalori tambahan (aturan), preferensi, dan alergi.
- RF-005: Sistem menyimpan nutrition plan per-tanggal untuk ditampilkan kembali.
- RF-006: Sistem mengirim reminder harian (push/local) untuk checklist nutrisi.

## 13. Requirement Non-Fungsional
- NFR-001: Respons API < 500ms untuk request lokal pada MVP (dataset kecil).
- NFR-002: Data sensitif (health) harus tersimpan secara terenkripsi pada production.
- NFR-003: Sistem harus menyertakan disclaimer kesehatan dan opsi untuk verifikasi oleh tenaga medis.

## 14. KPI & Metrik
- DAU/MAU
- Retensi 7/30 hari
- Rata-rata kepatuhan harian (persentase checklist diselesaikan)
- Conversion: onboarding → generate plan

## 15. Risiko & Mitigasi
- Risiko: Akurasi nutrisi
  - Mitigasi: Terapkan rule berdasarkan sumber medis & sertakan disclaimer; uji bersama tenaga kesehatan.
- Risiko: Privasi data kesehatan
  - Mitigasi: Enkripsi data, HTTPS, kebijakan privasi yang jelas.
- Risiko: Biaya LLM
  - Mitigasi: Cache hasil, gunakan LLM hanya untuk penjelasan/augmentation pada subset permintaan.

## 16. Roadmap Sprint (Rencana Cepat)
- Sprint 0 (1 wk): detail requirement, wireframes, data model
- Sprint 1 (2 wk): auth, profile, pregnancy setup, measurements
- Sprint 2 (2 wk): rule-based planner + seed food DB
- Sprint 3 (2 wk): UI polish, reminders, LLM augmentation prototype

## 17. Acceptance Tests (Contoh kasus uji sederhana)
- Test: registrasi dan login — ekspektasi: 201 created + dapat login
- Test: generate plan — ekspektasi: API mengembalikan plan dengan total_calories dan meals
- Test: reminder — ekspektasi: pengingat tampil pada waktu yang dijadwalkan (simulasi)

## 18. Artefak yang Bisa Dibuat Berikutnya
1. Scaffold Next.js + Tailwind + API routes untuk MVP
2. Skema DB SQL (SQLite/Postgres) + seed food data
3. Implementasi rule-based nutrition engine (TypeScript)
4. User stories & acceptance criteria terperinci

## 19. Pertanyaan Terbuka
- Sumber medis/aturan kalori yang dipakai — apakah ada preferensi sumber (WHO, ACOG, Kemenkes)?
- Target platform awal: web PWA saja atau harus ada mobile native?
- Bahasa UI: Indonesia saja atau bilingual (ID/EN)?

## 20. Next Steps
1. Konfirmasi sumber aturan nutrisi untuk planner.
2. Pilih artefak prioritas (scaffold / DB schema / engine / user stories).
3. Mulai sprint 0 deliverables (wireframes + DB schema minimal).

---
Dokumen ini dibuat otomatis dari `docs/idea.md` dan `analyst.md`. Jika ingin saya juga commit file ini ke git dan/atau membuat issue/tasks berdasarkan backlog, beri tahu saya langkah yang diinginkan.

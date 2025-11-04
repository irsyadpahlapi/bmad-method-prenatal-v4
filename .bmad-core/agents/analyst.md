```yaml
# analyst-template.yaml
metadata:
  title: "Analisis: Smart Prenatal Tracking App"
  source_file: "docs/idea.md"
  language: "id"
  generated_at: "" # ISO8601 timestamp (isi saat dipakai)

summary:
  short_description: "Aplikasi mobile/web untuk ibu hamil yang membantu memantau perkembangan janin dan memberikan rencana nutrisi harian dikustom per trimester."
  value_proposition: "Monitoring ringan + rekomendasi nutrisi terpersonalisasi + reminder untuk meningkatkan kepatuhan"

target_users:
  primary:
    - persona: "Ibu hamil"
      age_range: null
      pregnancy_weeks_range: "1-40"
      needs: ["panduan nutrisi", "monitoring sederhana"]
  secondary:
    - persona: "Pasangan / keluarga"
    - persona: "Bidan / dokter"

problems_solved:
  - "Aplikasi hanya mencatat tanpa rekomendasi praktis"
  - "Butuh saran nutrisi yang disesuaikan per trimester"

mvp_scope:
  features:
    - "Auth & profil pengguna (nama, EDD, alergi, preferensi makanan)"
    - "Input/record: berat badan, tanggal check-in"
    - "Nutrition Planner (rule-based): hitung kebutuhan tambahan kalori per trimester, susun rencana makan harian sederhana"
    - "Dashboard ringkasan trimester + checklist nutrisi harian"
    - "Reminder dasar (local/web push)"
    - "Storage prototype: SQLite / JSON (production: PostgreSQL)"
  acceptance_criteria:
    - "User bisa mendaftar dan menyimpan profil kehamilan"
    - "Backend bisa menghasilkan plan nutrisi per hari berdasar aturan sederhana"
    - "User menerima reminder harian"

full_product_features:
  - "Integrasi LLM untuk menjelaskan rekomendasi dan substitusi makanan"
  - "Grafik perkembangan & export laporan PDF"
  - "Panel klinis untuk bidan/dokter"
  - "Integrasi appointment / telemedicine"

technical_architecture:
  frontend: ["Next.js", "TypeScript", "Tailwind (PWA) atau React Native"]
  backend: ["Next.js API routes atau Node.js/Express + TypeScript"]
  database:
    prototype: "SQLite / JSON"
    production: "PostgreSQL"
  auth: ["NextAuth atau JWT"]
  ai: "OpenAI/LLM (opsional) untuk augmentation; core planner rule-based"

data_model:
  users:
    - name: "id"
      type: "uuid|int"
      description: "primary key"
    - name: "name"
      type: "string"
    - name: "email"
      type: "string"
    - name: "password_hash"
      type: "string"
  pregnancies:
    - name: "id"
      type: "uuid|int"
    - name: "user_id"
      type: "uuid|int"
    - name: "edd"
      type: "date"
    - name: "start_date"
      type: "date"
    - name: "trimester"
      type: "int"
  measurements:
    - name: "id"
      type: "uuid|int"
    - name: "pregnancy_id"
      type: "uuid|int"
    - name: "date"
      type: "date"
    - name: "weight"
      type: "float"
    - name: "blood_pressure"
      type: "string|null"
    - name: "notes"
      type: "text|null"
  food_items:
    - name: "id"
      type: "uuid|int"
    - name: "name"
      type: "string"
    - name: "calories"
      type: "int"
    - name: "protein"
      type: "float"
    - name: "fat"
      type: "float"
    - name: "carbs"
      type: "float"
    - name: "vitamins"
      type: "json|null"
  nutrition_plans:
    - name: "id"
      type: "uuid|int"
    - name: "pregnancy_id"
      type: "uuid|int"
    - name: "date"
      type: "date"
    - name: "meals"
      type: "json"
    - name: "total_calories"
      type: "int"

user_flow:
  - step: 1
    title: "Onboarding"
    description: "Buat akun dan isi profil kehamilan (EDD, alergi)"
  - step: 2
    title: "Dashboard"
    description: "Lihat ringkasan & tombol 'Generate Plan'"
  - step: 3
    title: "Generate Plan"
    description: "Backend hitung kebutuhan & pilih menu → tampilkan plan harian"
  - step: 4
    title: "Tracking"
    description: "Input berat harian; lihat grafik sederhana"
  - step: 5
    title: "Reminder"
    description: "Notifikasi vitamin/checkup"

rule_based_planner:
  approach:
    - "Hitung kebutuhan kalori dasar (BMR) + tambahan per trimester (aturan medis sederhana)"
    - "Pilih kombinasi food_items untuk mendekati target kalori dan makro"
    - "Prioritaskan preferensi dan alergi"
  config:
    trimester_calorie_addition:
      1: 0
      2: 340
      3: 452
    macros_ratio:
      protein: 0.15
      fat: 0.25
      carbs: 0.60
  notes: "Aturan di atas contoh; validasi medis diperlukan sebelum produksi"

api_spec:
  - method: "POST"
    path: "/api/auth/register"
    description: "Daftar user"
    request_body: "{name,email,password,edd,allergies,preferences}"
    responses:
      201: "Created"
  - method: "POST"
    path: "/api/auth/login"
    description: "Login user"
  - method: "GET"
    path: "/api/pregnancy/:id"
    description: "Ambil rincian kehamilan"
  - method: "POST"
    path: "/api/measurements"
    description: "Simpan measurement"
  - method: "GET"
    path: "/api/food-items"
    description: "List food items"
  - method: "POST"
    path: "/api/nutrition/generate"
    description: "Generate nutrition plan (rule-based)"

kpis:
  - "DAU/MAU"
  - "Retensi 7/30 hari"
  - "Rata-rata kepatuhan harian (checklist selesai)"
  - "Conversion onboarding → generate plan"

risks_and_mitigation:
  - risk: "Akurasi nutrisi"
    mitigation: "Gunakan aturan medis terverifikasi & disclaimer"
  - risk: "Privasi data kesehatan"
    mitigation: "Enkripsi, HTTPS, kebijakan privasi"
  - risk: "Biaya API LLM"
    mitigation: "Cache hasil, gunakan LLM hanya untuk augmentation"

roadmap_sprints:
  - sprint: "Sprint 0"
    duration: "1 week"
    goals: ["Requirement detail", "Wireframes", "Data model"]
  - sprint: "Sprint 1"
    duration: "2 weeks"
    goals: ["Auth", "Profile", "Pregnancy setup", "Measurements"]
  - sprint: "Sprint 2"
    duration: "2 weeks"
    goals: ["Rule-based planner", "Seed food DB"]
  - sprint: "Sprint 3"
    duration: "2 weeks"
    goals: ["UI polish", "Reminders", "LLM augmentation prototype"]

artifacts_available:
  - id: 1
    name: "Scaffold Next.js + Tailwind + API routes for MVP"
  - id: 2
    name: "DB schema SQL (SQLite/Postgres) + seed food data"
  - id: 3
    name: "Rule-based nutrition engine (TypeScript)"
  - id: 4
    name: "User stories & acceptance criteria"

notes:
  - "Template ini menjaga struktur analisis asli. Sesuaikan nilai numeric dan aturan medis sesuai saran profesional kesehatan."
  - "Jika ingin, saya bisa menulis file YAML ini ke `/path/to/analyst.yaml` atau meng-generate artifact nomor X dari `artifacts_available`."
```
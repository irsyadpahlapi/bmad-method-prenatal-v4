import { randomUUID } from 'crypto'

// In-memory mock store
export type MockUser = { id: string; name: string; email: string; password_hash: string; role: 'user' | 'admin' | 'clinician'; created_at: string; updated_at: string }
export type MockPregnancy = { id: string; user_id: string; edd: string; start_date: string; allergies?: string[]; preferences?: string[]; created_at: string; updated_at: string }
export type MockMeasurement = { id: string; pregnancy_id: string; date: string; weight?: number; blood_pressure?: string; notes?: string; created_at: string }
export type MockFoodItem = { id: string; name: string; name_en?: string; calories: number; protein?: number; fat?: number; carbs?: number; vitamins_json?: Record<string, number>; category?: string; portion_size?: string; created_at: string }
export type MockPlan = { id: string; pregnancy_id: string; date: string; meals_json: any[]; total_calories: number; notes?: string; created_at: string }

export const db = {
  users: [] as MockUser[],
  pregnancies: [] as MockPregnancy[],
  measurements: [] as MockMeasurement[],
  food_items: [] as MockFoodItem[],
  nutrition_plans: [] as MockPlan[],
}

const now = () => new Date().toISOString()

// Seed a few food items for UI
function seedFoodItems() {
  if (db.food_items.length === 0) {
    const foods: Omit<MockFoodItem, 'id' | 'created_at'>[] = [
      { name: 'Nasi Putih', name_en: 'White Rice', calories: 130, protein: 2.7, fat: 0.3, carbs: 28, vitamins_json: { vitamin_b1: 0.02 }, category: 'grains', portion_size: '100g' },
      { name: 'Ayam Tanpa Kulit', name_en: 'Skinless Chicken', calories: 165, protein: 31, fat: 3.6, carbs: 0, category: 'protein', portion_size: '100g' },
      { name: 'Bayam', name_en: 'Spinach', calories: 23, protein: 2.9, fat: 0.4, carbs: 3.6, vitamins_json: { vitamin_a: 9377 }, category: 'vegetables', portion_size: '100g' },
      { name: 'Yogurt Plain', name_en: 'Plain Yogurt', calories: 59, protein: 3.5, fat: 0.4, carbs: 4.7, category: 'dairy', portion_size: '100g' },
      { name: 'Tempe', name_en: 'Tempeh', calories: 193, protein: 20, fat: 11, carbs: 7.6, category: 'protein', portion_size: '100g' },
      { name: 'Pisang', name_en: 'Banana', calories: 89, protein: 1.1, fat: 0.3, carbs: 23, category: 'fruits', portion_size: '1 buah' },
    ]
    db.food_items.push(
      ...foods.map(f => ({ id: randomUUID(), created_at: now(), ...f }))
    )
  }
}

// Auto-seed on startup in mock mode
seedFoodItems()

// Immediately seed test accounts on module load in mock mode
if (process.env.USE_MOCK_DATA === 'true' && db.users.length === 0) {
  console.log('🔧 Auto-seeding test accounts on startup...')
  
  // User 1: test@test.com / password123
  const hash1 = '$2a$10$vt2nOcNL0Kk5A/vwUrNS.OzZv.tK4A.h6iO323ME57OzCICKFXs6a'
  const user1 = createUser('Test User', 'test@test.com', hash1)
  const preg1 = createPregnancy(user1.id, '2026-03-15', '2025-06-15', ['kacang tanah'], ['vegetarian'])

  // User 2: admin@zaya.com / admin123 (admin role)
  const hash2 = '$2a$10$ZaB6UvN4SSsMyV47WwyfPu.k/lr/7OBoC0defGQiyMc/nVpNLd.fq'
  const user2: MockUser = { id: randomUUID(), name: 'Admin', email: 'admin@zaya.com', password_hash: hash2, role: 'admin', created_at: now(), updated_at: now() }
  db.users.push(user2)

  createMeasurement({ pregnancy_id: preg1.id, date: '2025-10-01', weight: 62, notes: 'Pemeriksaan rutin' })
  createMeasurement({ pregnancy_id: preg1.id, date: '2025-11-01', weight: 64, notes: 'Naik 2kg' })

  console.log('✅ Test accounts ready: test@test.com / password123, admin@zaya.com / admin123')
}

export function createUser(name: string, email: string, password_hash: string) {
  if (db.users.find(u => u.email === email)) throw new Error('unique_violation')
  const u: MockUser = { id: randomUUID(), name, email, password_hash, role: 'user', created_at: now(), updated_at: now() }
  db.users.push(u)
  return u
}

export function findUserByEmail(email: string) {
  return db.users.find(u => u.email === email) || null
}

export function createPregnancy(user_id: string, edd: string, start_date: string, allergies?: string[], preferences?: string[]) {
  const p: MockPregnancy = { id: randomUUID(), user_id, edd, start_date, allergies, preferences, created_at: now(), updated_at: now() }
  db.pregnancies.push(p)
  return p
}

export function getPregnancyById(id: string) {
  return db.pregnancies.find(p => p.id === id) || null
}

export function createMeasurement(m: Omit<MockMeasurement, 'id' | 'created_at'>) {
  const row: MockMeasurement = { id: randomUUID(), created_at: now(), ...m }
  db.measurements.push(row)
  return row
}

export function listMeasurements(pregnancy_id: string, limit = 20, offset = 0) {
  const rows = db.measurements.filter(m => m.pregnancy_id === pregnancy_id).sort((a,b)=> (a.date < b.date ? 1 : -1))
  const total = rows.length
  return { rows: rows.slice(offset, offset + limit), total }
}

export function listFoodItems() {
  return db.food_items.slice().sort((a,b)=> a.name.localeCompare(b.name))
}

export function createFoodItem(item: Omit<MockFoodItem, 'id' | 'created_at'>) {
  const row: MockFoodItem = { id: randomUUID(), created_at: now(), ...item }
  db.food_items.push(row)
  return row
}

export function upsertNutritionPlan(pregnancy_id: string, date: string, meals_json: any[], total_calories: number, notes?: string) {
  const found = db.nutrition_plans.find(p => p.pregnancy_id === pregnancy_id && p.date === date)
  if (found) {
    found.meals_json = meals_json
    found.total_calories = total_calories
    found.notes = notes
    return found
  }
  const row: MockPlan = { id: randomUUID(), pregnancy_id, date, meals_json, total_calories, notes, created_at: now() }
  db.nutrition_plans.push(row)
  return row
}

export function getPlanByPregnancyAndDate(pregnancy_id: string, date: string) {
  return db.nutrition_plans.find(p => p.pregnancy_id === pregnancy_id && p.date === date) || null
}

export function listPlansByPregnancy(pregnancy_id: string, limit = 30) {
  return db.nutrition_plans.filter(p => p.pregnancy_id === pregnancy_id).sort((a,b)=> (a.date < b.date ? 1 : -1)).slice(0, limit)
}

// Seed default test accounts
export function seedMockData() {
  // Clear existing
  db.users = []
  db.pregnancies = []
  db.measurements = []
  db.nutrition_plans = []

  // User 1: test@test.com / password123
  const hash1 = '$2a$10$vt2nOcNL0Kk5A/vwUrNS.OzZv.tK4A.h6iO323ME57OzCICKFXs6a' // bcrypt hash of 'password123'
  const user1 = createUser('Test User', 'test@test.com', hash1)
  const preg1 = createPregnancy(user1.id, '2026-03-15', '2025-06-15', ['kacang tanah'], ['vegetarian'])

  // User 2: admin@zaya.com / admin123 (admin role)
  const hash2 = '$2a$10$ZaB6UvN4SSsMyV47WwyfPu.k/lr/7OBoC0defGQiyMc/nVpNLd.fq' // bcrypt hash of 'admin123'
  const user2: MockUser = { id: randomUUID(), name: 'Admin', email: 'admin@zaya.com', password_hash: hash2, role: 'admin', created_at: now(), updated_at: now() }
  db.users.push(user2)

  // Sample measurements for user1
  createMeasurement({ pregnancy_id: preg1.id, date: '2025-10-01', weight: 62, notes: 'Pemeriksaan rutin' })
  createMeasurement({ pregnancy_id: preg1.id, date: '2025-11-01', weight: 64, notes: 'Naik 2kg' })

  console.log('✅ Mock data seeded: test@test.com / password123, admin@zaya.com / admin123')
}

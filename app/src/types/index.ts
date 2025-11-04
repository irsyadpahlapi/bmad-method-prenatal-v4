// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'clinician';
  created_at: Date;
  updated_at: Date;
}

export interface UserCreate {
  name: string;
  email: string;
  password: string;
  edd?: string;
  allergies?: string[];
  preferences?: string[];
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Pregnancy types
export interface Pregnancy {
  id: string;
  user_id: string;
  edd: string;
  start_date: string;
  trimester: number;
  allergies?: string[];
  preferences?: string[];
  created_at: Date;
  updated_at: Date;
}

export interface PregnancyCreate {
  user_id: string;
  edd: string;
  start_date: string;
  allergies?: string[];
  preferences?: string[];
}

// Measurement types
export interface Measurement {
  id: string;
  pregnancy_id: string;
  date: string;
  weight?: number;
  blood_pressure?: string;
  notes?: string;
  created_at: Date;
}

export interface MeasurementCreate {
  pregnancy_id: string;
  date: string;
  weight?: number;
  blood_pressure?: string;
  notes?: string;
}

// Food Item types
export interface FoodItem {
  id: string;
  name: string;
  name_en?: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  vitamins_json?: Record<string, number>;
  category: string;
  portion_size: string;
  created_at: Date;
}

export interface FoodItemCreate {
  name: string;
  name_en?: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  vitamins_json?: Record<string, number>;
  category: string;
  portion_size: string;
}

// Nutrition Plan types
export interface Meal {
  name: string;
  calories: number;
  portions: string;
  notes?: string;
  foods: {
    food_id: string;
    food_name: string;
    quantity: number;
    unit: string;
  }[];
}

export interface NutritionPlan {
  id: string;
  pregnancy_id: string;
  date: string;
  meals_json: Meal[];
  total_calories: number;
  notes?: string;
  created_at: Date;
}

export interface NutritionPlanCreate {
  pregnancy_id: string;
  date: string;
  preferences?: string[];
  allergies?: string[];
}

// Reminder types
export interface Reminder {
  id: string;
  pregnancy_id: string;
  type: string;
  scheduled_at: Date;
  message: string;
  status: 'pending' | 'sent' | 'failed';
  sent_at?: Date;
  created_at: Date;
}

// Notification types
export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Dashboard types
export interface DashboardStats {
  trimester: number;
  weeks_pregnant: number;
  days_until_edd: number;
  last_weight?: number;
  weight_gain?: number;
  next_reminder?: Date;
  checklist_completion: number;
}

export interface DailyChecklist {
  date: string;
  items: {
    id: string;
    label: string;
    checked: boolean;
    category: 'nutrition' | 'medication' | 'exercise' | 'monitoring';
  }[];
}

// Rule-based Nutrition Planner
// Calculates additional calories by trimester and selects meals from food_items seed.
import { Meal } from '@/types';

export interface PlannerInput {
  trimester: 1 | 2 | 3;
  baseCalories?: number; // default 2000 kcal
  preferences?: string[];
  allergies?: string[];
}

export interface PlannerOutput {
  totalCalories: number;
  meals: Meal[];
}

const additionalCaloriesByTrimester = {
  1: 0,
  2: 340,
  3: 450,
} as const;

const pick = <T>(arr: T[], n: number) => arr.sort(() => 0.5 - Math.random()).slice(0, n);

const mockFoods = [
  { name: 'Nasi + Ayam + Bayam', calories: 650 },
  { name: 'Roti Gandum + Telur + Tomat', calories: 450 },
  { name: 'Yogurt + Almond + Pisang', calories: 400 },
  { name: 'Ubi + Salmon + Brokoli', calories: 700 },
  { name: 'Tempe + Nasi + Sayur Asem', calories: 550 },
];

export function generatePlan(input: PlannerInput): PlannerOutput {
  const base = input.baseCalories ?? 2000;
  const add = additionalCaloriesByTrimester[input.trimester];
  const total = base + add;

  // naive split: breakfast 30%, lunch 40%, dinner 30%
  const mealCal = [Math.round(total * 0.3), Math.round(total * 0.4), Math.round(total * 0.3)];
  const picked = pick(mockFoods, 3);

  const meals: Meal[] = picked.map((p, i) => ({
    name: ['Sarapan', 'Makan Siang', 'Makan Malam'][i],
    calories: mealCal[i],
    portions: '1 porsi',
    foods: [
      { food_id: 'mock', food_name: p.name, quantity: 1, unit: 'porsi' },
    ],
  }));

  return { totalCalories: total, meals };
}

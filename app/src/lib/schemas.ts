import { z } from 'zod'

export const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  edd: z.string().optional(),
  allergies: z.array(z.string()).optional(),
  preferences: z.array(z.string()).optional(),
})

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const MeasurementCreateSchema = z.object({
  pregnancy_id: z.string().uuid(),
  date: z.string(),
  weight: z.number().optional(),
  blood_pressure: z.string().optional(),
  notes: z.string().optional(),
})

export const NutritionGenerateSchema = z.object({
  pregnancy_id: z.string().uuid(),
  date: z.string(),
  preferences: z.array(z.string()).optional(),
  allergies: z.array(z.string()).optional(),
})

import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { NutritionGenerateSchema } from '@/lib/schemas'
import { query } from '@/lib/db'
import { generatePlan } from '@/lib/planner'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'

export default withMethods(['POST'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  const parsed = NutritionGenerateSchema.safeParse(req.body)
  if (!parsed.success) return json(res, 400, { success: false, error: parsed.error.flatten() })
  const { pregnancy_id, date, preferences, allergies } = parsed.data

  if (isMock) {
    const p = mock.getPregnancyById(pregnancy_id)
    if (!p) return json(res, 404, { success: false, error: 'Pregnancy not found' })
    const weeks = Math.floor((Date.now() - Date.parse(p.start_date)) / (1000*60*60*24*7))
    const trimester = (weeks <= 12 ? 1 : weeks <= 28 ? 2 : 3) as 1|2|3
    const plan = generatePlan({ trimester })
    const saved = mock.upsertNutritionPlan(pregnancy_id, date, plan.meals, plan.totalCalories, undefined)
    return json(res, 200, { success: true, data: saved })
  } else {
    const preg = await query('SELECT * FROM pregnancies WHERE id=$1', [pregnancy_id])
    if (preg.rowCount === 0) return json(res, 404, { success: false, error: 'Pregnancy not found' })

    const plan = generatePlan({ trimester: preg.rows[0].trimester as 1|2|3 })

    const result = await query(
      `INSERT INTO nutrition_plans (pregnancy_id, date, meals_json, total_calories, notes) VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (pregnancy_id, date) DO UPDATE SET meals_json=$3, total_calories=$4, notes=$5 RETURNING *`,
      [pregnancy_id, date, JSON.stringify(plan.meals), plan.totalCalories, null]
    )

    return json(res, 200, { success: true, data: result.rows[0] })
  }
})

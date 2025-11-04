import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'

async function get(_: NextApiRequest, res: NextApiResponse) {
  if (isMock) {
    return json(res, 200, { success: true, data: mock.listFoodItems() })
  }
  const rows = await query('SELECT * FROM food_items ORDER BY name ASC LIMIT 200')
  return json(res, 200, { success: true, data: rows.rows })
}

async function post(req: NextApiRequest, res: NextApiResponse) {
  const { name, calories, protein, fat, carbs, vitamins_json, category, portion_size } = req.body
  if (!name || !calories) return json(res, 400, { success: false, error: 'name and calories required' })
  if (isMock) {
    const row = mock.createFoodItem({ name, calories, protein, fat, carbs, vitamins_json, category, portion_size, name_en: undefined })
    return json(res, 201, { success: true, data: row })
  }
  const result = await query(
    `INSERT INTO food_items (name, calories, protein, fat, carbs, vitamins_json, category, portion_size)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [name, calories, protein ?? null, fat ?? null, carbs ?? null, vitamins_json ?? {}, category ?? null, portion_size ?? null]
  )
  return json(res, 201, { success: true, data: result.rows[0] })
}

export default withMethods(['GET', 'POST'], async function handler(req, res) {
  if (req.method === 'POST') return post(req, res)
  return get(req, res)
})

import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'
import { MeasurementCreateSchema } from '@/lib/schemas'

async function post(req: NextApiRequest, res: NextApiResponse) {
  const parsed = MeasurementCreateSchema.safeParse(req.body)
  if (!parsed.success) return json(res, 400, { success: false, error: parsed.error.flatten() })
  const { pregnancy_id, date, weight, blood_pressure, notes } = parsed.data
  if (isMock) {
    const row = mock.createMeasurement({ pregnancy_id, date, weight, blood_pressure, notes })
    return json(res, 201, { success: true, data: row })
  }
  const result = await query(
    `INSERT INTO measurements (pregnancy_id, date, weight, blood_pressure, notes) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [pregnancy_id, date, weight ?? null, blood_pressure ?? null, notes ?? null]
  )
  return json(res, 201, { success: true, data: result.rows[0] })
}

async function get(req: NextApiRequest, res: NextApiResponse) {
  const { pregId, page = '1', limit = '20' } = req.query
  if (typeof pregId !== 'string') return json(res, 400, { success: false, error: 'pregId required' })
  const p = Math.max(1, parseInt(page as string, 10))
  const l = Math.min(100, Math.max(1, parseInt(limit as string, 10)))
  const offset = (p - 1) * l
  if (isMock) {
    const { rows, total } = mock.listMeasurements(pregId, l, offset)
    return json(res, 200, { success: true, data: rows, total, page: p, limit: l })
  }
  const rows = await query(
    `SELECT * FROM measurements WHERE pregnancy_id=$1 ORDER BY date DESC LIMIT $2 OFFSET $3`,
    [pregId, l, offset]
  )
  const count = await query(`SELECT COUNT(1) FROM measurements WHERE pregnancy_id=$1`, [pregId])
  return json(res, 200, { success: true, data: rows.rows, total: parseInt(count.rows[0].count, 10), page: p, limit: l })
}

export default withMethods(['GET', 'POST'], async function handler(req, res) {
  if (req.method === 'POST') return post(req, res)
  return get(req, res)
})

import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'

export default withMethods(['GET'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { pregId } = req.query
  const { date } = req.query
  if (typeof pregId !== 'string') return json(res, 400, { success: false, error: 'pregId required' })

  if (isMock) {
    if (date && typeof date === 'string') {
      const found = mock.getPlanByPregnancyAndDate(pregId, date)
      if (!found) return json(res, 404, { success: false, error: 'Not found' })
      return json(res, 200, { success: true, data: found })
    }
    const rows = mock.listPlansByPregnancy(pregId, 30)
    return json(res, 200, { success: true, data: rows })
  } else {
    if (date && typeof date === 'string') {
      const result = await query('SELECT * FROM nutrition_plans WHERE pregnancy_id=$1 AND date=$2', [pregId, date])
      if (result.rowCount === 0) return json(res, 404, { success: false, error: 'Not found' })
      return json(res, 200, { success: true, data: result.rows[0] })
    }
    const rows = await query('SELECT * FROM nutrition_plans WHERE pregnancy_id=$1 ORDER BY date DESC LIMIT 30', [pregId])
    return json(res, 200, { success: true, data: rows.rows })
  }
})

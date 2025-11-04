import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'

export default withMethods(['GET'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  if (typeof id !== 'string') return json(res, 400, { success: false, error: 'Invalid id' })

  if (isMock) {
    const p = mock.getPregnancyById(id)
    if (!p) return json(res, 404, { success: false, error: 'Not found' })
    // compute trimester in mock
    const weeks = Math.floor((Date.now() - Date.parse(p.start_date)) / (1000*60*60*24*7))
    const trimester = weeks <= 12 ? 1 : weeks <= 28 ? 2 : 3
    return json(res, 200, { success: true, data: { ...p, trimester } })
  } else {
    const result = await query('SELECT * FROM pregnancies WHERE id=$1', [id])
    if (result.rowCount === 0) return json(res, 404, { success: false, error: 'Not found' })
    return json(res, 200, { success: true, data: result.rows[0] })
  }
})

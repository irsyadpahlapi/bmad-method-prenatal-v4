import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'

export default withMethods(['POST'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  // For MVP we just accept and return ok.
  return json(res, 200, { success: true, message: 'Subscribed (mock)' })
})

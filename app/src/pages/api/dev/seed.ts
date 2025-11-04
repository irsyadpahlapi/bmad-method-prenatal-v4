import type { NextApiRequest, NextApiResponse } from 'next'
import { json } from '@/lib/api'
import { isMock } from '@/lib/config'
import { seedMockData } from '@/lib/mock/store'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!isMock) {
    return json(res, 400, { success: false, error: 'Seed only available in mock mode' })
  }

  seedMockData()
  return json(res, 200, { 
    success: true, 
    message: 'Mock data seeded',
    accounts: [
      { email: 'test@test.com', password: 'password123', role: 'user' },
      { email: 'admin@zaya.com', password: 'admin123', role: 'admin' }
    ]
  })
}

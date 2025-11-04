import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { RegisterSchema } from '@/lib/schemas'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'
import { hashPassword, generateToken } from '@/lib/auth'

export default withMethods(['POST'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  const parsed = RegisterSchema.safeParse(req.body)
  if (!parsed.success) {
    return json(res, 400, { success: false, error: parsed.error.flatten() })
  }

  const { name, email, password, edd, allergies, preferences } = parsed.data
  const password_hash = await hashPassword(password)

  try {
    if (isMock) {
      const user = mock.createUser(name, email, password_hash)
      if (edd) mock.createPregnancy(user.id, edd, new Date().toISOString().slice(0,10), allergies, preferences)
      const token = generateToken({ sub: user.id, email: user.email })
      return json(res, 201, { success: true, data: { id: user.id, name: user.name, email: user.email, token } })
    } else {
      const userRes = await query(
        `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING *`,
        [name, email, password_hash]
      )
      const user = userRes.rows[0]

      if (edd) {
        await query(
          `INSERT INTO pregnancies (user_id, edd, start_date, allergies, preferences) VALUES ($1, $2, CURRENT_DATE, $3, $4)`,
          [user.id, edd, allergies ?? [], preferences ?? []]
        )
      }

      const token = generateToken({ sub: user.id, email: user.email })
      return json(res, 201, { success: true, data: { id: user.id, name: user.name, email: user.email, token } })
    }
  } catch (e: any) {
    if (e.message?.includes('unique') || e.code === '23505') {
      return json(res, 409, { success: false, error: 'Email already registered' })
    }
    throw e
  }
})

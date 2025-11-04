import type { NextApiRequest, NextApiResponse } from 'next'
import { withMethods, json } from '@/lib/api'
import { LoginSchema } from '@/lib/schemas'
import { query } from '@/lib/db'
import { isMock } from '@/lib/config'
import * as mock from '@/lib/mock/store'
import { comparePassword, generateToken } from '@/lib/auth'

export default withMethods(['POST'], async function handler(req: NextApiRequest, res: NextApiResponse) {
  const parsed = LoginSchema.safeParse(req.body)
  if (!parsed.success) {
    return json(res, 400, { success: false, error: parsed.error.flatten() })
  }

  const { email, password } = parsed.data
  const user = isMock ? mock.findUserByEmail(email) : (await query('SELECT * FROM users WHERE email=$1 LIMIT 1', [email])).rows[0]
  if (!user) return json(res, 401, { success: false, error: 'Invalid credentials' })

  const ok = await comparePassword(password, user.password_hash)
  if (!ok) return json(res, 401, { success: false, error: 'Invalid credentials' })

  const token = generateToken({ sub: user.id, email: user.email })
  return json(res, 200, { success: true, data: { token, user: { id: user.id, name: user.name, email: user.email } } })
})

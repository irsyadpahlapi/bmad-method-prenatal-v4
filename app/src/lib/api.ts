import type { NextApiRequest, NextApiResponse } from 'next'

export type Handler = (req: NextApiRequest, res: NextApiResponse) => Promise<void> | void

export const json = (res: NextApiResponse, status: number, data: any) => {
  res.status(status).json(data)
}

export const withMethods = (methods: string[], handler: Handler): Handler => {
  return async (req, res) => {
    if (!methods.includes(req.method || '')) {
      return json(res, 405, { success: false, error: 'Method Not Allowed' })
    }
    try {
      await handler(req, res)
    } catch (e: any) {
      console.error(e)
      return json(res, 500, { success: false, error: 'Internal Server Error' })
    }
  }
}

export const requireAuth = (handler: Handler): Handler => {
  return async (req, res) => {
    // TODO: Add real JWT verification if needed
    await handler(req, res)
  }
}

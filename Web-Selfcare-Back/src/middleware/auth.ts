import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/auth'

declare global {
  namespace Express {
    interface Request {
      userId?: string
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided',
        error: 'Unauthorized'
      })
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
        error: 'Unauthorized'
      })
    }

    req.userId = decoded.userId
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Authentication failed',
      error: 'Unauthorized'
    })
  }
}

export const optional = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (token) {
      const decoded = verifyToken(token)
      if (decoded) {
        req.userId = decoded.userId
      }
    }

    next()
  } catch (error) {
    next()
  }
}

import { Request, Response, NextFunction } from 'express'
import { body, validationResult } from 'express-validator'

export const validateEmail = () => body('email').isEmail().withMessage('Invalid email')

export const validatePassword = () => body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      error: errors.array().map(err => err.msg).join(', ')
    })
  }
  next()
}

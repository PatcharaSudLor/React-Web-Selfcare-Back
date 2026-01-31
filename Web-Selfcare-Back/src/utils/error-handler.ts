import { Response } from 'express'

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

export const handleError = (error: any, res: Response) => {
  console.error('Error:', error)

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      error: error.message
    })
  }

  // Supabase auth errors
  if (error.message && error.message.includes('Invalid login credentials')) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
      error: 'Invalid login credentials'
    })
  }

  if (error.message && error.message.includes('User already registered')) {
    return res.status(409).json({
      success: false,
      message: 'Email already registered',
      error: 'Email already registered'
    })
  }

  // Default error
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: error.message || 'Unknown error'
  })
}

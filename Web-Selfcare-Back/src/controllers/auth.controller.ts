import { Request, Response } from 'express'
import { supabase } from '../config/supabase'
import { generateTokens, hashPassword, verifyPassword } from '../utils/auth'
import { validateUserRegistration } from '../utils/validators'
import { ApiError, handleError } from '../utils/error-handler'

export const authController = {
  // Register new user
  async register(req: Request, res: Response) {
    try {
      const { email, password } = req.body

      const { valid, errors } = validateUserRegistration(email, password)
      if (!valid) {
        return res.status(400).json({ success: false, message: 'Validation error', error: errors.join(', ') })
      }

      // Try to sign up with Supabase
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password
      })

      if (signUpError) {
        throw new ApiError(400, signUpError.message || 'Registration failed')
      }

      // Generate JWT token
      const tokens = generateTokens(data.user!.id)

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
          user: {
            id: data.user!.id,
            email: data.user!.email
          },
          ...tokens
        }
      })
    } catch (error) {
      handleError(error, res)
    }
  },

  // Login user
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body

      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' })
      }

      // Sign in with Supabase
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (signInError) {
        throw new ApiError(401, 'Invalid email or password')
      }

      // Generate JWT token
      const tokens = generateTokens(data.user!.id)

      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: data.user!.id,
            email: data.user!.email
          },
          ...tokens
        }
      })
    } catch (error) {
      handleError(error, res)
    }
  },

  // Logout user
  async logout(req: Request, res: Response) {
    try {
      res.json({
        success: true,
        message: 'Logout successful'
      })
    } catch (error) {
      handleError(error, res)
    }
  }
}

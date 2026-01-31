import { Request, Response } from 'express'
import { supabase } from '../config/supabase'
import { validateUserInfo } from '../utils/validators'
import { calculateBMI, calculateBMR, calculateTDEE } from '../utils/health-calculator'
import { handleError, ApiError } from '../utils/error-handler'

export const userController = {
  // Get user profile
  async getProfile(req: Request, res: Response) {
    try {
      const userId = req.userId

      if (!userId) {
        throw new ApiError(401, 'User not authenticated')
      }

      // Get user from users table
      const { data, error } = await supabase.from('users').select('*').eq('id', userId).single()

      if (error) {
        throw new ApiError(404, 'User not found')
      }

      res.json({
        success: true,
        message: 'User profile retrieved',
        data
      })
    } catch (error) {
      handleError(error, res)
    }
  },

  // Create/Update user info
  async saveUserInfo(req: Request, res: Response) {
    try {
      const userId = req.userId
      const { username, gender, height, weight, age, bloodType } = req.body

      if (!userId) {
        throw new ApiError(401, 'User not authenticated')
      }

      const { valid, errors } = validateUserInfo(req.body)
      if (!valid) {
        return res.status(400).json({ success: false, message: 'Validation error', error: errors.join(', ') })
      }

      // Calculate health metrics
      const { bmi, category } = calculateBMI(weight, height)
      const bmr = calculateBMR(gender, weight, height, age)
      const tdee = calculateTDEE(bmr, 'moderate') // Default to moderate activity

      // Get user email from Supabase auth
      const { data: userData, error: userError } = await supabase.auth.admin.getUserById(userId)

      if (userError || !userData.user) {
        throw new ApiError(404, 'User not found in auth')
      }

      // Upsert user data to Supabase
      const { data, error } = await supabase
        .from('users')
        .upsert(
          {
            id: userId,
            email: userData.user.email,
            username,
            gender,
            height,
            weight,
            age,
            bloodType,
            bmi,
            bmiCategory: category,
            bmr,
            tdee,
            updatedAt: new Date().toISOString()
          },
          { onConflict: 'id' }
        )
        .select()
        .single()

      if (error) {
        throw new ApiError(400, error.message || 'Failed to save user info')
      }

      res.json({
        success: true,
        message: 'User info saved successfully',
        data
      })
    } catch (error) {
      handleError(error, res)
    }
  },

  // Update specific health metric
  async updateMetric(req: Request, res: Response) {
    try {
      const userId = req.userId
      const { metric, value } = req.body

      if (!userId) {
        throw new ApiError(401, 'User not authenticated')
      }

      const validMetrics = ['bmi', 'bmr', 'tdee', 'weight', 'height']
      if (!validMetrics.includes(metric)) {
        throw new ApiError(400, `Invalid metric. Valid metrics: ${validMetrics.join(', ')}`)
      }

      const updateData: any = {
        [metric]: value,
        updatedAt: new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', userId)
        .select()
        .single()

      if (error) {
        throw new ApiError(400, error.message || 'Failed to update metric')
      }

      res.json({
        success: true,
        message: `${metric} updated successfully`,
        data
      })
    } catch (error) {
      handleError(error, res)
    }
  }
}

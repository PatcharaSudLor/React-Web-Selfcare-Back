import { Request, Response } from 'express'
import { calculateBMI, calculateBMR, calculateTDEE, calculateCalorieGoals } from '../utils/health-calculator'

export const healthController = {
  // Calculate BMI
  async calculateBmi(req: Request, res: Response) {
    try {
      const { weight, height } = req.body

      if (!weight || !height || weight <= 0 || height <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Valid weight and height are required'
        })
      }

      const { bmi, category } = calculateBMI(weight, height)

      res.json({
        success: true,
        message: 'BMI calculated',
        data: {
          bmi,
          category,
          weight,
          height
        }
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error calculating BMI',
        error: error.message
      })
    }
  },

  // Calculate BMR
  async calculateBmr(req: Request, res: Response) {
    try {
      const { gender, weight, height, age } = req.body

      if (!gender || !weight || !height || !age) {
        return res.status(400).json({
          success: false,
          message: 'Gender, weight, height, and age are required'
        })
      }

      const bmr = calculateBMR(gender, weight, height, age)

      res.json({
        success: true,
        message: 'BMR calculated',
        data: {
          bmr,
          weight,
          height,
          age,
          gender
        }
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error calculating BMR',
        error: error.message
      })
    }
  },

  // Calculate TDEE
  async calculateTdee(req: Request, res: Response) {
    try {
      const { bmr, activityLevel } = req.body

      if (!bmr || !activityLevel) {
        return res.status(400).json({
          success: false,
          message: 'BMR and activity level are required'
        })
      }

      const tdee = calculateTDEE(bmr, activityLevel)
      const goals = calculateCalorieGoals(tdee)

      res.json({
        success: true,
        message: 'TDEE calculated',
        data: {
          bmr,
          tdee,
          activityLevel,
          goals
        }
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: 'Error calculating TDEE',
        error: error.message
      })
    }
  }
}

import { Router } from 'express'
import { healthController } from '../controllers/health.controller'

const router = Router()

/**
 * @route   POST /api/health/bmi
 * @desc    Calculate BMI
 * @body    { weight, height }
 */
router.post('/bmi', healthController.calculateBmi)

/**
 * @route   POST /api/health/bmr
 * @desc    Calculate BMR (Basal Metabolic Rate)
 * @body    { gender, weight, height, age }
 */
router.post('/bmr', healthController.calculateBmr)

/**
 * @route   POST /api/health/tdee
 * @desc    Calculate TDEE (Total Daily Energy Expenditure)
 * @body    { bmr, activityLevel }
 */
router.post('/tdee', healthController.calculateTdee)

export default router

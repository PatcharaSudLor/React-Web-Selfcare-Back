import { Router } from 'express'
import { userController } from '../controllers/user.controller'
import { authenticate } from '../middleware/auth'

const router = Router()

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @auth    Required
 */
router.get('/profile', authenticate, userController.getProfile)

/**
 * @route   POST /api/users/info
 * @desc    Save/Update user info (username, gender, height, weight, age, blood type)
 * @auth    Required
 * @body    { username, gender, height, weight, age, bloodType }
 */
router.post('/info', authenticate, userController.saveUserInfo)

/**
 * @route   PUT /api/users/metric
 * @desc    Update specific user metric
 * @auth    Required
 * @body    { metric, value }
 */
router.put('/metric', authenticate, userController.updateMetric)

export default router

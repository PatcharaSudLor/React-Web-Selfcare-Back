import { Router } from 'express'
import { authController } from '../controllers/auth.controller'
import { validateEmail, validatePassword, validate } from '../middleware/validation'

const router = Router()

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @body    { email, password }
 */
router.post('/register', validateEmail(), validatePassword(), validate, authController.register)

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @body    { email, password }
 */
router.post('/login', authController.login)

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 */
router.post('/logout', authController.logout)

export default router

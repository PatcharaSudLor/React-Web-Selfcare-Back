import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.routes'
import userRoutes from './routes/user.routes'
import healthRoutes from './routes/health.routes'

dotenv.config()

const app = express()

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Root Route
app.get('/', (req, res) => {
  res.json({ message: 'Selfcare Backend API', status: 'success' })
})

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Selfcare Backend API is running' })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/health', healthRoutes)

// API Documentation
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Selfcare API v1.0',
    endpoints: {
      health: '/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout'
      },
      users: {
        profile: 'GET /api/users/profile',
        saveInfo: 'POST /api/users/info',
        updateMetric: 'PUT /api/users/metric'
      },
      healthinfo: {
        calculateBmi: 'POST /api/healthinfo/bmi',
        calculateBmr: 'POST /api/healthinfo/bmr',
        calculateTdee: 'POST /api/healthinfo/tdee'
      }
    }
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  })
})

export default app
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'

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
  res.json({ message: 'ได้', status: 'success' })
})

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Selfcare Backend API is running' })
})

// API Routes
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Selfcare API v1.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      users: '/api/users',
      healths: '/api/healths',
      recipes: '/api/recipes',
      workouts: '/api/workouts',
      schedules: '/api/schedules'
    }
  })
})

export default app
// User Types
export interface User {
  id: string
  email: string
  username: string
  gender: 'male' | 'female'
  height: number
  weight: number
  age: number
  bloodType: string
  bmi?: number
  bmiCategory?: string
  bmr?: number
  tdee?: number
  createdAt: Date
  updatedAt: Date
}

export interface UserRegisterRequest {
  email: string
  password: string
}

export interface UserLoginRequest {
  email: string
  password: string
}

export interface UserInfoRequest {
  username: string
  gender: 'male' | 'female'
  height: number
  weight: number
  age: number
  bloodType: string
}

// Workout Types
export interface Workout {
  id: string
  userId: string
  name: string
  duration: number // in minutes
  calories: number
  date: Date
  type: 'cardio' | 'strength' | 'flexibility' | 'sports'
  createdAt: Date
}

// Meal/Recipe Types
export interface Recipe {
  id: string
  userId?: string
  name: string
  description: string
  calories: number
  protein: number
  carbs: number
  fat: number
  ingredients: string[]
  instructions: string
  isPublic: boolean
  createdAt: Date
}

// Health Metrics
export interface HealthMetrics {
  id: string
  userId: string
  bmi: number
  bmiCategory: string
  bmr: number
  tdee: number
  updatedAt: Date
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export interface AuthToken {
  accessToken: string
  refreshToken?: string
  expiresIn: number
}

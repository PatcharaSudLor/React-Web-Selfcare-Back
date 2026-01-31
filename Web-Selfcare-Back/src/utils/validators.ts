// Validate email format
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password strength
export const isValidPassword = (password: string): boolean => {
  return password.length >= 6
}

// Validate user registration data
export const validateUserRegistration = (email: string, password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!email || !password) {
    errors.push('Email and password are required')
    return { valid: false, errors }
  }

  if (!isValidEmail(email)) {
    errors.push('Invalid email format')
  }

  if (!isValidPassword(password)) {
    errors.push('Password must be at least 6 characters')
  }

  return { valid: errors.length === 0, errors }
}

// Validate user info data
export const validateUserInfo = (data: any): { valid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!data.username || data.username.trim().length === 0) {
    errors.push('Username is required')
  }

  if (!data.gender || !['male', 'female'].includes(data.gender)) {
    errors.push('Valid gender is required')
  }

  if (!data.height || data.height <= 0 || data.height > 300) {
    errors.push('Valid height is required (0-300 cm)')
  }

  if (!data.weight || data.weight <= 0 || data.weight > 500) {
    errors.push('Valid weight is required (0-500 kg)')
  }

  if (!data.age || data.age < 1 || data.age > 150) {
    errors.push('Valid age is required (1-150 years)')
  }

  if (!data.bloodType) {
    errors.push('Blood type is required')
  }

  return { valid: errors.length === 0, errors }
}

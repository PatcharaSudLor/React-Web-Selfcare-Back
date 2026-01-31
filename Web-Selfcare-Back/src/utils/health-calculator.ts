// Calculate BMI
export const calculateBMI = (weight: number, height: number): { bmi: number; category: string } => {
  const heightInMeters = height / 100
  const bmi = weight / (heightInMeters * heightInMeters)
  const roundedBmi = Math.round(bmi * 10) / 10

  let category = ''
  if (bmi < 18.5) {
    category = 'Underweight'
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal'
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight'
  } else if (bmi >= 30 && bmi < 35) {
    category = 'Obese'
  } else {
    category = 'Morbidly Obese'
  }

  return { bmi: roundedBmi, category }
}

// Calculate BMR using Mifflin-St Jeor Equation
export const calculateBMR = (gender: 'male' | 'female', weight: number, height: number, age: number): number => {
  let bmr = 0

  if (gender === 'male') {
    // Men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
    bmr = 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    // Women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
    bmr = 10 * weight + 6.25 * height - 5 * age - 161
  }

  return Math.round(bmr)
}

// Calculate TDEE based on activity level
export const calculateTDEE = (bmr: number, activityLevel: 'sedentary' | 'light' | 'moderate' | 'very' | 'extra'): number => {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
    extra: 1.9
  }

  const multiplier = multipliers[activityLevel] || 1.55
  return Math.round(bmr * multiplier)
}

// Calculate calorie goals
export const calculateCalorieGoals = (tdee: number) => {
  return {
    maintainWeight: tdee,
    mildWeightLoss: tdee - 250, // Lose 0.25 kg/week
    weightLoss: tdee - 500, // Lose 0.5 kg/week
    mildWeightGain: tdee + 250, // Gain 0.25 kg/week
    weightGain: tdee + 500 // Gain 0.5 kg/week
  }
}

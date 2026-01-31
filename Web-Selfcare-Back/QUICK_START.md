# Getting Started - Quick Start Guide

## 1️⃣ Setup Supabase (2 minutes)

1. Go to [Supabase](https://supabase.com) and create a new project
2. Get your credentials:
   - Project URL → `SUPABASE_URL`
   - Service Role Key → `SUPABASE_SERVICE_ROLE_KEY` (from Settings > API)

3. Create the `users` table in SQL Editor:
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(255),
  gender VARCHAR(20),
  height DECIMAL(5, 2),
  weight DECIMAL(5, 2),
  age INT,
  bloodType VARCHAR(10),
  bmi DECIMAL(5, 2),
  bmiCategory VARCHAR(50),
  bmr INT,
  tdee INT,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

## 2️⃣ Install & Setup (3 minutes)

```bash
# Install dependencies
npm install

# Copy env template
cp .env.example .env

# Edit .env with your Supabase credentials
nano .env
```

## 3️⃣ Start Server (1 minute)

```bash
npm run dev
```

✅ Server running on `http://localhost:3000`

## 4️⃣ Test with Postman/cURL

### Register User
```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### Response (save the token!)
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "uuid-here",
      "email": "test@example.com"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 604800
  }
}
```

### Save User Info
```bash
POST http://localhost:3000/api/users/info
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "username": "John Doe",
  "gender": "male",
  "height": 180,
  "weight": 75,
  "age": 25,
  "bloodType": "O+"
}
```

## 5️⃣ Connect Frontend

Update your Frontend's API base URL:

```typescript
// In Frontend code
const API_URL = 'http://localhost:3000'

// When logging in, store the token
localStorage.setItem('authToken', response.data.accessToken)

// In API calls, include the token
headers: {
  'Authorization': `Bearer ${localStorage.getItem('authToken')}`
}
```

## 📝 API Endpoints Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | ❌ | Register user |
| POST | `/api/auth/login` | ❌ | Login user |
| POST | `/api/auth/logout` | ✅ | Logout user |
| GET | `/api/users/profile` | ✅ | Get profile |
| POST | `/api/users/info` | ✅ | Save user info |
| PUT | `/api/users/metric` | ✅ | Update metric |
| POST | `/api/health/bmi` | ❌ | Calculate BMI |
| POST | `/api/health/bmr` | ❌ | Calculate BMR |
| POST | `/api/health/tdee` | ❌ | Calculate TDEE |

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Change port in .env
PORT=3001
```

### Supabase connection error
- Check `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env`
- Make sure Supabase project is active

### JWT token errors
- Make sure `JWT_SECRET` is set in `.env`
- Token expires in 7 days (configurable)

### CORS errors
- Check `CORS_ORIGIN` matches your Frontend URL
- Default is `http://localhost:5173` (Vite)

## 📚 Full Documentation

See `README.md` for complete API documentation and schema details.

## ✅ What's Working

✅ User Authentication (Register/Login)
✅ User Profile Management
✅ Health Metrics Storage
✅ BMI Calculation
✅ BMR Calculation
✅ TDEE Calculation
✅ JWT Protection
✅ Input Validation
✅ Error Handling
✅ CORS Setup

## 🚀 Next Steps

1. ✅ Connect your Frontend to these endpoints
2. ⏳ Implement Workouts feature
3. ⏳ Implement Meals/Recipes feature
4. ⏳ Implement AI Assistant
5. ⏳ Add unit tests

---

**Ready to go!** 🎉

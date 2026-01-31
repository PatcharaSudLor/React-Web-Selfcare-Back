# Selfcare Backend API

A TypeScript/Express backend for the Selfcare health tracking application.

## Features

- **Authentication**: User registration and login with JWT tokens
- **User Management**: Store and manage user profiles with health metrics
- **Health Calculations**: BMI, BMR, and TDEE calculations
- **Supabase Integration**: Database and authentication via Supabase

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth + JWT
- **Security**: Helmet, bcrypt

## Installation

1. **Clone and install dependencies**:
```bash
cd Web-Selfcare-Back
npm install
```

2. **Create `.env` file**:
```bash
cp .env.example .env
```

3. **Configure environment variables**:
```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret_key
```

4. **Start development server**:
```bash
npm run dev
```

## API Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com"
    },
    "accessToken": "jwt_token",
    "expiresIn": 604800
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com"
    },
    "accessToken": "jwt_token",
    "expiresIn": 604800
  }
}
```

#### Logout
```
POST /api/auth/logout
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "Logout successful"
}
```

### Users

#### Get User Profile
```
GET /api/users/profile
Authorization: Bearer <token>

Response:
{
  "success": true,
  "message": "User profile retrieved",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "john_doe",
    "gender": "male",
    "height": 180,
    "weight": 75,
    "age": 25,
    "bloodType": "O+",
    "bmi": 23.1,
    "bmiCategory": "Normal",
    "bmr": 1750,
    "tdee": 2710
  }
}
```

#### Save User Info
```
POST /api/users/info
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "john_doe",
  "gender": "male",
  "height": 180,
  "weight": 75,
  "age": 25,
  "bloodType": "O+"
}

Response:
{
  "success": true,
  "message": "User info saved successfully",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "john_doe",
    "gender": "male",
    "height": 180,
    "weight": 75,
    "age": 25,
    "bloodType": "O+",
    "bmi": 23.1,
    "bmiCategory": "Normal",
    "bmr": 1750,
    "tdee": 2710,
    "updatedAt": "2024-01-31T12:00:00Z"
  }
}
```

#### Update User Metric
```
PUT /api/users/metric
Authorization: Bearer <token>
Content-Type: application/json

{
  "metric": "weight",
  "value": 80
}

Valid metrics: bmi, bmr, tdee, weight, height

Response:
{
  "success": true,
  "message": "weight updated successfully",
  "data": { ... }
}
```

### Health

#### Calculate BMI
```
POST /api/health/bmi
Content-Type: application/json

{
  "weight": 75,
  "height": 180
}

Response:
{
  "success": true,
  "message": "BMI calculated",
  "data": {
    "bmi": 23.1,
    "category": "Normal",
    "weight": 75,
    "height": 180
  }
}
```

#### Calculate BMR
```
POST /api/health/bmr
Content-Type: application/json

{
  "gender": "male",
  "weight": 75,
  "height": 180,
  "age": 25
}

Response:
{
  "success": true,
  "message": "BMR calculated",
  "data": {
    "bmr": 1750,
    "gender": "male",
    "weight": 75,
    "height": 180,
    "age": 25
  }
}
```

#### Calculate TDEE
```
POST /api/health/tdee
Content-Type: application/json

{
  "bmr": 1750,
  "activityLevel": "moderate"
}

Activity Levels:
- sedentary (1.2x multiplier)
- light (1.375x multiplier)
- moderate (1.55x multiplier)
- very (1.725x multiplier)
- extra (1.9x multiplier)

Response:
{
  "success": true,
  "message": "TDEE calculated",
  "data": {
    "bmr": 1750,
    "tdee": 2710,
    "activityLevel": "moderate",
    "goals": {
      "maintainWeight": 2710,
      "mildWeightLoss": 2460,
      "weightLoss": 2210,
      "mildWeightGain": 2960,
      "weightGain": 3210
    }
  }
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(255) NOT NULL,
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

## Running in Development

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app.ts                 # Express app setup
├── server.ts              # Server entry point
├── config/
│   └── supabase.ts        # Supabase client
├── types/
│   └── index.ts           # TypeScript types
├── utils/
│   ├── auth.ts           # JWT & password utilities
│   ├── health-calculator.ts  # Health metric calculations
│   ├── validators.ts      # Input validation
│   └── error-handler.ts   # Error handling
├── middleware/
│   ├── auth.ts           # JWT authentication middleware
│   └── validation.ts      # Express validator middleware
├── controllers/
│   ├── auth.controller.ts # Auth logic
│   ├── user.controller.ts # User logic
│   └── health.controller.ts # Health calculations
└── routes/
    ├── auth.routes.ts    # Auth endpoints
    ├── user.routes.ts    # User endpoints
    └── health.routes.ts   # Health endpoints
```

## Next Steps

- [ ] Implement Workouts endpoints
- [ ] Implement Meals/Recipes endpoints
- [ ] Implement AI Assistant endpoints
- [ ] Implement Favorites endpoints
- [ ] Implement Schedule endpoints
- [ ] Add data validation for all endpoints
- [ ] Add request logging and monitoring
- [ ] Add unit tests
- [ ] Deploy to production

## Contributing

Please make sure to follow the existing code style and structure.

## License

ISC

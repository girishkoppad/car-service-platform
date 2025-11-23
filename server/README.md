# AutoAid Backend Server

## Setup Instructions

1. Install dependencies:
```bash
cd server
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user (admin/user/mechanic)
- `POST /api/login` - Login user

### Users (Admin only)
- `GET /api/users` - Get all users

### Mechanics
- `GET /api/mechanics` - Get all mechanics
- `PUT /api/mechanics/:id/verify` - Update mechanic verification status (Admin only)

## Database Schema

### users table
- id, name, email, phone, password, role, created_at

### mechanics table
- id, user_id, license_number, verification_status, rating, completed_jobs, earnings

### service_requests table
- id, user_id, mechanic_id, service_type, location, status, created_at

## Environment Variables
- PORT: Server port (default: 3001)
- JWT_SECRET: Secret key for JWT tokens (change in production)

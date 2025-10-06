# Dating App

A scalable dating application built with NestJS backend and Next.js frontend.

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeORM** - Object-Relational Mapping
- **MySQL/SQLite** - Database (configurable)
- **JWT** - Authentication
- **Passport** - Authentication strategies
- **bcryptjs** - Password hashing
- **class-validator** - Validation decorators

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Query** - Data fetching and caching
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Headless UI** - Accessible UI components

## Prerequisites

- Node.js 20.x
- npm 10.x
- MySQL (optional - SQLite is configured by default)

## Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/dating-app.git
   cd dating-app
   ```

2. **Install dependencies:**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Set up environment variables:**
   
   Backend (create `backend/.env`):
   ```env
   # App Environment
   NODE_ENV=development
   PORT=3000

   # Database Configuration
   DATABASE_TYPE=mysql
   # For SQLite
   # DATABASE_DATABASE=dating_app.db
   # For MySQL
   DATABASE_HOST=localhost
   DATABASE_PORT=3306
   DATABASE_USERNAME=your-username
   DATABASE_PASSWORD=your-password
   DATABASE_NAME=dating_app

   # JWT Authentication
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d

   # Cors Configuration
   CORS_ORIGIN=http://localhost:3001
   ```

   Frontend (create `frontend/.env.local`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Start development servers:**
   ```bash
   # Start backend
   cd backend
   npm run start:dev
   
   # In a new terminal, start frontend
   cd frontend
   npm run dev
   ```

   This will start:
   - Backend API on http://localhost:3000
   - Frontend on http://localhost:3001

## Project Structure

```
dating-app/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── profiles/       # User profiles
│   │   ├── matches/        # Matching system
│   │   ├── messages/       # Messaging system
│   │   ├── config/         # Configuration modules
│   │   └── common/         # Common utilities and decorators
│   ├── .env                # Environment variables
│   └── package.json
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript types
│   └── package.json
├── DEPLOYMENT.md           # Deployment instructions
└── README.md               # This file
```

## Available Scripts

### Backend

- `npm run start` - Start in production mode
- `npm run start:dev` - Start in development mode with hot reload
- `npm run build` - Build for production
- `npm run test` - Run tests
- `npm run lint` - Run linting

### Frontend

- `npm run dev` - Start in development mode
- `npm run build` - Build for production
- `npm run start` - Start in production mode
- `npm run lint` - Run linting

## Features

- **User Authentication** - Secure login and registration
- **User Profiles** - Create and manage detailed profiles
- **Matching System** - Find compatible matches
- **Friend Requests** - Send and receive connection requests
- **Dashboard** - View potential matches
- **Responsive Design** - Works on mobile and desktop

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/profile` - Get current user profile

### Users
- `GET /users` - Get all users (admin)
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user

### Profiles
- `GET /profiles/:id` - Get profile by ID
- `POST /profiles` - Create profile
- `PATCH /profiles/:id` - Update profile

### Matches
- `GET /matches/potential` - Get potential matches
- `POST /matches/friend-request` - Send friend request
- `PATCH /matches/friend-request/:id` - Update friend request status
- `GET /matches/friend-requests` - Get all friend requests

## Deployment

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## License

MIT
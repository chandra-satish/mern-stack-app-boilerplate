# Node.js + Express.js API Application

This is a production-ready, scalable, and highly modular RESTful API built using Node.js, Express.js, and MongoDB (using Mongoose). The file and folder layout matches the provided project structure architecture diagram.

## Project Structure

```text
my-express-app/
├── .env                  # Environment variables config
├── .env.example          # Template for environment variables
├── .gitignore            # Git exclusion rules
├── package.json          # Project metadata & scripts
├── README.md             # Project documentation
├── src/
│   ├── config/
│   │   ├── config.js     # App configuration loading
│   │   └── db.js         # Mongoose database connection
│   ├── controllers/
│   │   ├── auth.controller.js # Authentication controller
│   │   └── user.controller.js # User controller
│   ├── models/
│   │   ├── user.model.js # User database schema & methods
│   │   └── index.js      # Aggregated model exporter
│   ├── routes/
│   │   ├── auth.routes.js# Authentication routes
│   │   ├── user.routes.js# User profile CRUD routes
│   │   └── index.js      # Global API router aggregator
│   ├── middlewares/
│   │   ├── auth.middleware.js # Auth protection & role filters
│   │   ├── error.middleware.js# Global error handling mapper
│   │   └── validate.middleware.js # Schema validation middleware
│   ├── services/
│   │   ├── auth.service.js# Authentication services
│   │   └── user.service.js# User CRUD services
│   ├── utils/
│   │   ├── logger.js     # Winston logger utility
│   │   ├── response.util.js# Unified HTTP response helper
│   │   └── token.util.js # JWT signing & verification helpers
│   ├── validators/
│   │   ├── auth.validator.js # Auth request schemas (Joi)
│   │   └── user.validator.js # User request schemas (Joi)
│   ├── app.js            # Express app configuration
│   └── server.js         # Main server startup entry point
├── tests/
│   ├── auth.test.js      # Supertest auth integration tests
│   └── user.test.js      # Supertest user integration tests
└── public/
    └── uploads/
        └── .gitkeep      # Placeholder for file uploads folder
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended, tested on v24.15.0)
- [MongoDB](https://www.mongodb.com/) (running instance locally or via Atlas)

### Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure environmental variables inside `.env` if different from defaults.

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

- Start server in development mode (with hot reloading via `nodemon`):
  ```bash
  npm run dev
  ```
- Start server in production mode:
  ```bash
  npm start
  ```

### Running Tests

Run the integration test suite using Jest and Supertest (runs fully isolated with mocked DB operations):
```bash
npm run test
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create a new user profile
- `POST /api/auth/login` - Authenticate credentials and return a Bearer JWT
- `GET /api/auth/me` - Retrieve logged-in user profile (Requires Authorization header: `Bearer <token>`)

### Users
- `GET /api/users` - Retrieve all users (Requires Admin authorization)
- `GET /api/users/:id` - Retrieve user profile by ID (Requires Bearer token)
- `PUT /api/users/:id` - Update user profile details (Requires Bearer token)
- `DELETE /api/users/:id` - Delete user profile (Requires Bearer token)

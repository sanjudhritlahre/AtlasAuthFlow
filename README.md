# AtlasAuthFlow: Secure User Management API

A polished Node.js, Express, and MongoDB backend project built to showcase modern backend development skills in a recruiter-friendly way. This project demonstrates how to connect a Node.js server to MongoDB Atlas, build secure authentication flows, manage user data with Mongoose, and protect routes with middleware-based authorization.

## Project Overview

This application is a lightweight but powerful backend system for user management. It includes:
- User registration with secure password hashing
- User login with JWT-based authentication
- Protected profile update functionality
- Middleware-driven request handling and authorization
- Clean separation of concerns using routes, models, and database connection layers

## Why This Project Stands Out

This project is more than a basic CRUD app. It reflects practical backend engineering skills such as:
- Building RESTful APIs with Express
- Connecting and managing a cloud database using MongoDB Atlas
- Modeling data with Mongoose schemas
- Implementing secure authentication and authorization
- Protecting sensitive routes using middleware
- Managing environment variables and application configuration

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose ODM
- JSON Web Tokens (JWT)
- dotenv
- Node.js crypto module
- REST API design

## Core Features

### 1. MongoDB Atlas Setup
The project is designed to connect to a MongoDB Atlas cluster using a connection string stored in environment variables.

### 2. MongoDB + Mongoose Setup
MongoDB is integrated through Mongoose for schema-based data modeling and database interaction.

### 3. Basic CRUD Application with Node.js and Express
The project demonstrates backend operations for user management, including:
- Create user account
- Login user
- Update user profile information

### 4. Middleware and Authentication
The app uses middleware to process requests and JWT-based authentication to protect routes.

### 5. Security Best Practices
- Passwords are hashed before storage
- Salts are generated for password protection
- JWT tokens are used for authenticated sessions
- Protected routes require valid authorization headers

## Project Structure

```bash
├── db/
│   └── connection.js
├── middlewares/
│   └── auth.middleware.js
├── models/
│   └── users.models.js
├── routes/
│   └── users.routes.js
├── index.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the project root and add:

```env
DATABASE_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=8000
```

4. Start the server

```bash
npm start
```

## API Endpoints

### User Signup
- Method: POST
- Route: `/user/singup`
- Description: Creates a new user account

### User Login
- Method: GET
- Route: `/user/login`
- Description: Verifies credentials and returns a JWT token

### Update User Name
- Method: PATCH
- Route: `/user/`
- Description: Updates the authenticated user's name

## Skills Demonstrated

This project highlights a strong foundation in:
- Backend Development
- REST API Development
- Database Integration
- Authentication & Authorization
- Middleware Implementation
- Secure Password Handling
- Environment Configuration
- Clean Code Structure

## Author

Sanju Dhritlahre

## Final Note

This project reflects a solid understanding of real-world backend development and is a strong example of how to build a secure, scalable, and well-structured Node.js application with MongoDB.
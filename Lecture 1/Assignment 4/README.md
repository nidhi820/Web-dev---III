# Lab Assignment 4
## Secure Connect and Communication Platform

### Course
Web Development III

### Technology Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Socket.IO
- dotenv
- Thunder Client

### Project Description
Secure Connect and Communication Platform is a backend application developed using Node.js and Express.js. It provides secure user authentication, protected resources, personal notes management and real-time communication.

### Features

1. User Signup and Login
2. Password Hashing using bcrypt
3. JWT Authentication
4. Protected Routes
5. Role-Based Access Control (RBAC)
6. Notes CRUD Operations
7. Real-Time Chat using Socket.IO
8. Event-Driven Programming using EventEmitter
9. Environment Variable Management using dotenv
10. MongoDB Database Integration

### Installation

Install dependencies:

npm install

### Run Project

node server.js

### Server URL

http://localhost:5000

### API Endpoints

POST /api/auth/signup

POST /api/auth/login

POST /api/notes

GET /api/notes

PUT /api/notes/:id

DELETE /api/notes/:id

GET /api/admin/dashboard

### Conclusion

This project demonstrates the implementation of backend authentication, authorization, secure password management, database operations and real-time communication using Node.js and Express.js.
# Job Tracker

A full-stack MERN application to track job applications.

## Features
- Add a new job application
- View all applications
- Update application status (Applied, Interview, Offer, Rejected)
- Filter jobs by status
- Delete a job application

## Tech Stack
- Frontend: React, Vite, Axios
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose

## How to Run

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend
npm install
npm run dev

Frontend runs on http://localhost:5173
Backend runs on http://localhost:5000

## Architecture
React frontend communicates with Express REST APIs. Backend uses JWT authentication, bcrypt password hashing, and Mongoose models for users and jobs. Protected routes verify the JWT before allowing job operations.

## Environment Variables
Create a `.env` file inside `backend`:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

## Testing
Manually tested registration, login, logout, adding a job, editing a job, deleting a job, changing status, searching, filtering by status, and dashboard counts. Also tested invalid login and empty form validation.

## Known Limitations
No email verification or password reset. No file upload for resumes. App is not deployed; it runs locally with MongoDB.

## Code0 Usage
I used the Code0 VS Code extension during development for:
- Generating initial Express server and route boilerplate
- Debugging JWT authentication middleware errors
- Explaining Mongoose schema and controller code
- Refactoring React components for job form and dashboard
- Reviewing code for validation and error handling improvements

## Screenshots
![Dashboard](dashboard.png)
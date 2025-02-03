# Job Board Platform

A production-ready Job Board Platform built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Authentication**: JWT-based auth with Role-Based Access Control (User, Employer, Admin).
- **Job Management**: Employers can post, edit, and delete jobs.
- **Job Search**: Advanced filtering and search for job seekers.
- **Applications**: Seekers can apply, Employers can view applicants.
- **Admin Panel**: Manage users and content.
- **Responsive UI**: Built with React and Tailwind CSS.

## Project Structure

- `backend/`: Node.js/Express API
- `frontend/`: React + Vite Application

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas URL)

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Configure Environment Variables:
- A `.env` file is already created in `backend/.env`.
- Ensure your MongoDB is running locally on default port `27017` or update `MONGO_URI` in `.env`.

Run the server:
```bash
# Development mode (nodemon)
npm run dev
```
Server should run on `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
The app will open at `http://localhost:5173`.

## Roles & Credentials

You can register new accounts.
- Select **Job Seeker** to apply for jobs.
- Select **Employer** to post jobs.

**Admin Access:**
To create an admin, you can manually update a user's role to `'admin'` in the MongoDB database, or use a seeding script (not included).

## API Documentation

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/jobs` - Get all jobs (public)
- `POST /api/jobs` - Create job (Employer)
- `POST /api/applications/:jobId` - Apply for job (User)

## Tech Stack

- **Frontend**: React, Tailwind CSS, Axios, Context API
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT

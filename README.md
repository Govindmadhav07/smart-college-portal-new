# 🎓 Smart College Management & Student Portal

A role-based college portal built to bring common academic and administrative workflows into one web application for students, teachers, and administrators.

<p align="left">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

## 🌐 Live Demo

**Frontend preview:** [Open Smart College Portal](https://Govindmadhav07.github.io/smart-college-portal-new/)

The frontend is published through GitHub Pages. Features that read or write data require the backend API and database to be running and correctly configured; use the local setup below when those services are unavailable.

## 📸 Screenshots

Real application screenshots are not yet included in this repository. Add screenshots captured from the running application to `docs/screenshots/` before presenting the project publicly. Recommended captures:

- Home page with the Student, Teacher, and Admin login options
- Student dashboard
- Attendance or results page
- Teacher dashboard and assignment review page
- Admin dashboard

Avoid screenshots that expose real student records, email addresses, phone numbers, credentials, API keys, or payment details.

## Overview

The Smart College Portal is a web application developed to organize college-related information and workflows in one place. It provides separate areas for students, teachers, and administrators, with role-specific pages and protected routes.

The frontend uses React and Vite. The backend is a Node.js and Express application that exposes API routes and connects to MongoDB through Mongoose.

## Features

### Student
- Student login and protected dashboard
- Attendance and results pages
- Assignment listing and submission interface
- Notices
- Student fee page

### Teacher
- Teacher login and protected dashboard
- Student-related pages
- Attendance management interface
- Marks and marks-report pages
- Assignment management and review interface

### Administrator
- Admin login and protected dashboard
- Student and teacher management pages
- Course management
- Notice management
- Fee management interface

> Feature availability in the codebase does not by itself confirm that every workflow is production-ready. Validate login, API permissions, database operations, payments, uploads, and deployment in a test environment before relying on them.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, React Router, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| File handling | Multer |
| Payments | Razorpay SDK dependency (integration requires configuration and testing) |
| Version control | Git, GitHub |

## Application Structure

```text
smart-college-portal-new/
├── public/                 # Static frontend assets
├── src/                    # React pages, components and styles
├── server/
│   ├── models/             # Mongoose models
│   ├── routes/             # Express API routes
│   ├── uploads/            # Upload directory
│   ├── server.js           # Backend entry point
│   └── package.json        # Backend scripts and dependencies
├── index.html
├── package.json            # Frontend scripts and dependencies
├── vite.config.js
└── README.md
```

## Run Locally

### Prerequisites
- Node.js and npm
- MongoDB connection string (local or hosted)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Govindmadhav07/smart-college-portal-new.git
cd smart-college-portal-new
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure backend environment

Copy `server/.env.example` to `server/.env`, then replace the placeholders with your own credentials. On Windows PowerShell, run this from the repository root:

```powershell
Copy-Item server/.env.example server/.env
```

The backend reads these variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

The current backend server listens on port `5000`. Keep your real credentials in the local `server/.env` file or your hosting provider's environment settings. Never commit `server/.env`.

### 4. Install backend dependencies

```bash
cd server
npm install
```

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend entry point currently listens on port `5000`.

### 6. Start the frontend

Open a second terminal in the repository root:

```bash
npm run dev
```

Open the local URL printed by Vite (commonly `http://localhost:5173`).

## Available Scripts

### Frontend (repository root)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

### Backend (`server/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the backend with nodemon |
| `npm start` | Start the backend with Node.js |

## API Route Groups

The Express server registers these API route prefixes:

- `/api/auth`
- `/api/students`
- `/api/teachers`
- `/api/courses`
- `/api/notices`
- `/api/attendance`
- `/api/results`
- `/api/assignments`
- `/api/fees`

The root route (`/`) and `/api/test` provide simple server status responses.

## Security Notes

- Never commit `.env` files, API keys, database credentials, or JWT secrets.
- Use unique, strong secrets for each environment.
- Restrict CORS to trusted frontend origins before production use.
- Protect role-specific API endpoints on the server, not only in the frontend.
- Rotate any credentials that have previously been committed to a public repository.

## Deployment

The codebase has previously been configured for separate frontend and backend hosting. Deployment status and live URLs should be verified before use; configure environment variables and allowed frontend origins in the hosting dashboard.

## Contributors

| Contributor | Contribution |
|---|---|
| Govind Madhav | Project development |
| Agni Kumar | Project development |

## Future Improvements

- Add automated API and end-to-end tests
- Improve form validation and error handling
- Add assignment submission history and deadline notifications
- Strengthen role-based authorization and audit logging
- Improve responsive layouts and accessibility
- Document verified deployment URLs and add application screenshots

---

**Developed as an academic project using React, Node.js, Express, and MongoDB.**

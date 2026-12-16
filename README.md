# Dormio — Student Accommodation Platform

Dormio is a full-stack university project designed to help students find accommodation, view property details, make bookings, contact the service, and save roommate preferences.

## Features

- Student registration and login
- Property browsing and property detail pages
- Accommodation booking
- Enquiry/contact form
- Roommate preference management
- MySQL database with related tables for users, properties, bookings, enquiries, and roommate preferences
- REST API built with Node.js and Express

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Database:** MySQL
- **API:** REST endpoints

## Project Structure

```text
Dormio/
├── BACKEND/
│   ├── database/
│   │   ├── db.js
│   │   └── schema.sql
│   ├── routes/
│   │   ├── bookingRoutes.js
│   │   ├── enquiryRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── roommateRoutes.js
│   │   └── userRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── FRONTEND/
│   ├── css/
│   ├── data/
│   ├── js/
│   └── *.html
├── .gitignore
└── README.md
```

## Setup

### 1. Install dependencies

Open a terminal in `BACKEND` and run:

```bash
npm install
```

### 2. Create the database

Create a MySQL database named `dormio`, then run `BACKEND/database/schema.sql` in MySQL Workbench or the MySQL command line.

### 3. Configure environment variables

Copy `BACKEND/.env.example` to `BACKEND/.env` and replace the placeholder MySQL values with your local credentials.

**Do not commit `.env` to GitHub.**

### 4. Start the backend

```bash
npm start
```

The API runs on port 3000 by default.

### 5. Open the frontend

Open `FRONTEND/index.html` with a local development server such as VS Code Live Server.

## Security improvement

The original university version stored passwords directly in the database and allowed login using only an email address. The portfolio version was updated to hash passwords with `bcryptjs` during registration and verify passwords during login.

## Project context

This project was originally developed as a university project. The portfolio version keeps the original project structure and functionality while cleaning up the repository for public sharing and improving the authentication flow.

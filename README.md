# Student Attendance Tracker - Backend

## Project Overview
This is the backend for a student attendance tracking system built with Node.js, Express, and MongoDB. It provides REST APIs for CRUD on attendance records.

## Features
- GET /attendances: List all.
- POST /attendances: Create new.
- PUT /attendances/:id: Update.
- DELETE /attendances/:id: Delete.

## Tech Stack
- Node.js + Express
- MongoDB

## API Endpoints Plan
- GET /attendances: Returns array of attendances.
- POST /attendances: Body { studentName: string, date: string (YYYY-MM-DD), className: string, status: "present"|"absent" }. Returns created object.
- PUT /attendances/:id: Body with updates. Returns updated object.
- DELETE /attendances/:id: Returns success message.

## Setup Guide
1. Clone the repo: `git clone https://github.com/yourusername/student-attendance-tracker-backend.git`
2. Install dependencies: `npm install`
3. Set env vars: Create .env with MONGO_URI=your_mongo_connection_string
4. Run server: `node server.js` or `npm start`

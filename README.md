# Feedback System - MERN Stack

A simple feedback system where students can submit feedback forms for teachers, and teachers can view all feedbacks.

## Features

- **Student Feedback Form**: Students can submit feedback with their name, email, teacher name, subject, rating (1-5), and feedback message
- **Teacher Feedback View**: Teachers can view all feedbacks with filtering options by teacher name and subject
- **Statistics**: View total feedback count and average rating
- **Modern UI**: Clean and responsive design

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Styling**: CSS3

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB installed and running locally, or use MongoDB Atlas

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory (already provided):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/feedback-system
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

## Usage

1. **Submit Feedback (Student View)**
   - Click on "Submit Feedback" tab
   - Fill in all the required fields
   - Select a rating from 1 to 5 stars
   - Write your feedback
   - Click "Submit Feedback"

2. **View Feedback (Teacher View)**
   - Click on "View Feedback" tab
   - See all submitted feedbacks
   - Filter by teacher name or subject
   - View statistics like total feedbacks and average rating

## API Endpoints

- `GET /api/feedback` - Get all feedbacks
- `GET /api/feedback/teacher/:teacherName` - Get feedbacks by teacher name
- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback/stats/teacher/:teacherName` - Get statistics for a teacher

## Project Structure

```
Feedback System/
├── backend/
│   ├── models/
│   │   └── Feedback.js
│   ├── routes/
│   │   └── feedbackRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.jsx
│   │   │   ├── FeedbackForm.css
│   │   │   ├── FeedbackList.jsx
│   │   │   └── FeedbackList.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Notes

- Make sure MongoDB is running before starting the backend server
- For production, update the MongoDB connection string in the `.env` file
- CORS is enabled for local development



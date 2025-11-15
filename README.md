# Loan Management System

A full-stack real-time loan origination and approval system with customer and officer dashboards.

## Features

- **Real-time Communication**: Socket.IO for instant loan updates without page refresh
- **Customer Dashboard**: Apply for loans (Personal, Home, Auto), track status
- **Officer Dashboard**: Review pending loans, approve/reject, add notes
- **Authentication**: Login and Register with role-based access (Customer/Officer)
- **Debt-to-Income Calculation**: Automatic DTI calculation for loan review
- **Status Tracking**: Pending, Approved, Rejected loan statuses
- **Beautiful UI**: Dark theme with modern design

## Project Structure

\`\`\`
loan-management/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Loan.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── loans.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── CustomerDashboard.jsx
    │   │   └── OfficerDashboard.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── LoanCard.jsx
    │   ├── App.jsx
    │   ├── index.js
    │   └── CSS files (one per page/component)
    ├── public/
    │   └── index.html
    └── package.json
\`\`\`

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB with Mongoose
- Socket.IO for real-time communication
- JWT for authentication
- CORS enabled

**Frontend:**
- React 18
- React Router
- Axios for API calls
- Socket.IO Client
- Vanilla CSS with separate files per component

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
\`\`\`bash
cd loan-management/backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file (already exists with defaults):
\`\`\`
MONGODB_URI=mongodb://localhost:27017/loan-management
FRONTEND_URL=http://localhost:3000
\`\`\`

4. Start the backend server:
\`\`\`bash
npm start
\`\`\`

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
\`\`\`bash
cd loan-management/frontend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the frontend:
\`\`\`bash
npm start
\`\`\`

Frontend runs on `http://localhost:3000`

## Usage

### Demo Users

**Create new accounts by registering:**

1. **Customer Account:**
   - Register with role: "Customer"
   - Go to Customer Dashboard
   - Apply for loans with amount, type, and income
   - Track loan status in real-time

2. **Officer Account:**
   - Register with role: "Officer"
   - Go to Officer Dashboard
   - View all pending loans
   - Click on a loan to review
   - Add notes and approve/reject
   - Customer sees update instantly via Socket.IO

## Real-Time Features

- When a customer submits a loan application, it appears **instantly** on the officer dashboard
- When an officer approves/rejects a loan, the customer sees the update **instantly** without refreshing
- All updates use WebSocket (Socket.IO) for real-time communication

## API Endpoints

**Authentication:**
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

**Loans:**
- `POST /api/loans` - Create new loan application
- `GET /api/loans` - Get loans (filters by customer or officer)
- `PUT /api/loans/:id` - Update loan status and notes

## Environment Variables

**Backend (.env):**
\`\`\`
MONGODB_URI=mongodb://localhost:27017/loan-management
FRONTEND_URL=http://localhost:3000
\`\`\`




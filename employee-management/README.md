# Full-Stack Employee Management System (EMS)

A modern, responsive, full-stack Employee Management System built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## Features

*   **Authentication**: Secure JWT-based Login & Signup.
*   **Modern UI**: Beautiful, clean design with dark/light mode toggle.
*   **Dashboard**: Displays total employees, departments count, and average salary.
*   **Employee Management**: Add, edit, view, and delete employees.
*   **Search & Filter**: Search employees by name and filter by department.
*   **Sorting**: Sort the employee table by name or salary.
*   **Rating System**: Simple 1-5 star employee performance rating.
*   **Responsive**: Works seamlessly on desktop and mobile devices.

## Tech Stack

*   **Frontend**: React.js (Vite), Tailwind CSS, Lucide React (icons), Axios, React Router.
*   **Backend**: Node.js, Express.js, Mongoose, JWT, bcryptjs.
*   **Database**: MongoDB (Local instance at `mongodb://127.0.0.1:27017/employees`).

## How to Run Locally

### Prerequisites

*   Node.js and npm installed.
*   MongoDB installed and running locally.

### 1. Setup Backend

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies (if not already installed):
    ```bash
    npm install
    ```
3.  Start the backend server:
    ```bash
    node server.js
    ```
    *(The server will start on port 5000)*

### 2. Setup Frontend

1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies (if not already installed):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *(The React app will typically start on port 5173)*

### 3. Usage
- Open your browser and go to the frontend URL (e.g., `http://localhost:5173`).
- Sign up for a new account.
- Log in and start managing employees!

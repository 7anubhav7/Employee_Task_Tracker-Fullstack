# Employee Task Tracker

A full-stack web application for managing employees and their tasks within a company. This internal tool allows viewing all employees and their tasks, adding and updating tasks, filtering tasks by status or employee, and viewing a dashboard summary.

## Tech Stack

### Frontend

- **React** - UI framework
- **Vite** - Build tool and development server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with responsive design

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma** - ORM for database operations
- **SQLite** - Database (file-based, easy setup)

### Development Tools

- **Nodemon** - Automatic server restart during development
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logging

## Architecture Overview

The application follows a traditional 3-tier architecture:

Frontend (React) ↔ Backend (Express.js) ↔ Database (SQLite)

### Key Features

- **Employee Management**: CRUD operations for employees
- **Task Management**: CRUD operations for tasks with status tracking
- **Dashboard**: Summary statistics and analytics
- **Filtering**: Tasks can be filtered by status and employee
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```text
├── backend/
│ ├── src/
│ │ ├── routes/
│ │ │ ├── employees.js
│ │ │ ├── tasks.js
│ │ │ └── dashboard.js
│ │ ├── config.js
│ │ └── server.js
│ ├── prisma/
│ │ ├── schema.prisma
│ │ └── seed.js
│ ├── .env
│ └── package.json
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Dashboard.jsx
│ │ │ ├── Employees.jsx
│ │ │ └── Tasks.jsx
│ │ ├── services/
│ │ │ └── api.js
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── index.html
│ ├── vite.config.js
│ ├── .env
│ └── package.json
└── README.md
```

## Application Images

![](images/img1.jpg)

![](images/img2.jpg)

![](images/img3.jpg)

![](images/img4.jpg)

## Setup & Run Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend

npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

The backend will run on http://localhost:3001

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:3000

### Production Build

To build for production:

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
```

The built files will be in the frontend/dist directory.

## API Endpoint Documentation

### Employees

| Method |      Endpoint       |                        Description |
| :----- | :-----------------: | ---------------------------------: |
| GET    |   /api/employees    | Get all employees with their tasks |
| GET    | /api/employees/:id  |                 Get employee by ID |
| POST   |   /api/employees    |                Create new employee |
| PUT    | /api/employees/:id  |                    Update employee |
| DELETE | /api/employees/:id  |                    Delete employee |

### Tasks

| Method |    Endpoint     |                                                   Description |
| :----- | :-------------: | ------------------------------------------------------------: |
| GET    |   /api/tasks    | Get all tasks (supports query parameters: status, employeeId) |
| GET    | /api/tasks/:id  |                                                Get task by ID |
| POST   |   /api/tasks    |                                               Create new task |
| PUT    | /api/tasks/:id  |                                                   Update task |
| DELETE | /api/tasks/:id  |                                                   Delete task |

### Dashboard

| Method |        Endpoint         |                      Description |
| :----- | :---------------------: | -------------------------------: |
| GET    | /api/dashboard/summary  | Get dashboard summary statistics |

### Health Check

| Method |   Endpoint   |           Description |
| :----- | :----------: | --------------------: |
| GET    | /api/health  | Health check endpoint |

## Database Schema

### Employees Table

| Column Name | Description                   |
| :---------- | :---------------------------- |
| id          | (Primary Key, Auto-increment) |
| name        | (String)                      |
| email       | (String, Unique)              |
| position    | (String)                      |
| department  | (String)                      |
| createdAt   | (DateTime)                    |
| updatedAt   | (DateTime)                    |

### Tasks Table

| Column Name  | Description                                        |
| :----------- | :------------------------------------------------- |
| id           | (Primary Key, Auto-increment)                      |
| title        | (String)                                           |
| description  | (String, Optional)                                 |
| status       | (Enum: PENDING, IN_PROGRESS, COMPLETED, CANCELLED) |
| priority     | (Enum: LOW, MEDIUM, HIGH, URGENT)                  |
| dueDate      | (DateTime, Optional)                               |
| employeeId   | (Foreign Key to Employees)                         |
| createdAt    | (DateTime)                                         |
| updatedAt    | (DateTime)                                         |

## Sample Data

The application comes with pre-seeded data including:

- 5 sample employees across different departments
- 8 sample tasks with various statuses and priorities

## Assumptions & Limitations

### Assumptions

- Each task must be assigned to one employee
- Employees can have multiple tasks
- Task status follows a predefined workflow
- No user authentication (all data is accessible to all users)

### Limitations

- No user authentication or authorization
- No real-time updates
- No file attachments for tasks
- No task commenting system
- No email notifications

## Future Enhancements

- User authentication and role-based access
- Real-time updates using WebSockets
- File attachments for tasks
- Task comments and activity log
- Email notifications for task assignments
- Advanced reporting and analytics
- Calendar view for tasks
- Task templates and recurring tasks

## Development Notes

- The backend uses SQLite for easy setup, but can be easily switched to PostgreSQL or MySQL
- CORS is enabled for development
- Error handling is implemented on both frontend and backend
- The UI is fully responsive and works on mobile devices

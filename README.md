# Employee Management System

A full-stack Employee Management System built with React, Node.js, Express, and SQL. The application includes user authentication, role-based access, and employee record management.

## Features

- User registration and login
- JWT-based authentication
- Role-based access control
- Admin can add, update, and delete employees
- Employees can view employee records
- Search employees by name, email, or department
- Pagination for employee list
- React frontend with dashboard
- Express backend with MySQL database

## Tech Stack

### Frontend

- React
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express.js
- SQL
- JWT
- bcryptjs
- dotenv
- cors

## Project Structure

```text
assignment/
|-- backend/
|   |-- config/
|   |-- controller/
|   |-- middleware/
|   |-- routes/
|   |-- .env.example
|   |-- package.json
|   `-- server.js
|-- frontend/
|   |-- public/
|   |-- src/
|   `-- package.json
`-- README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone your-repository-link
cd assignment
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder and add the following values:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=company_db
JWT_SECRET=your_secret
```

Start the backend server:

```bash
node server.js
```

The backend will run on:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run on:

```text
http://localhost:3000
```

## API Endpoints

### Auth Routes

```text
POST /api/auth/register
POST /api/auth/login
```

### Employee Routes

```text
GET    /api/employees
GET    /api/employees/:id
POST   /api/employees
PUT    /api/employees/:id
DELETE /api/employees/:id
```

## Environment Variables

| Variable | Description |
| --- | --- |
| PORT | Backend server port |
| DB_HOST | MySQL host |
| DB_USER | MySQL username |
| DB_PASSWORD | MySQL password |
| DB_NAME | MySQL database name |
| JWT_SECRET | Secret key for JWT authentication |

## Author

Kirti

# Student Management System

A Full Stack Student Management System built using **Java, Spring Boot, React.js, and MySQL**. This application allows users to manage student records through a clean dashboard and RESTful APIs.

## Project Overview

The Student Management System is designed to perform student record management operations using a React frontend and a Spring Boot backend connected to a MySQL database.

## Features

- Add new student records
- View all registered students
- Search students by name, email, course, or ID
- Update existing student details
- Delete student records
- REST API integration between frontend and backend
- Responsive dashboard interface

## Technology Stack

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Database**
- MySQL

**Tools**
- Visual Studio Code
- Postman
- Git & GitHub

## Project Structure

```text
Student-Management-System/
│
├── backend/
│   └── demo/
│       ├── src/
│       ├── pom.xml
│       └── mvnw
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── components/
│   │   │   └── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vipuljoshi1806/Student-Management-System.git
cd Student-Management-System
```

### 2. Configure MySQL Database

Create a MySQL database:

```sql
CREATE DATABASE springboot_db;
```

Configure your database credentials using environment variables.

**Windows PowerShell:**

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

### 3. Run the Spring Boot Backend

```bash
cd backend/demo
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Integration

The frontend communicates with the Spring Boot backend through REST APIs.

Main operations include:

- Create Student
- Get All Students
- Get Student By ID
- Update Student
- Delete Student

Base API URL:

`http://localhost:8080/api/students`

## Future Improvements

- User authentication and authorization
- Pagination and sorting
- Improved form validation
- Deployment to a cloud platform

## Author

**Vipul Joshi**

GitHub: https://github.com/vipuljoshi1806

---

*Developed as part of my Java Full Stack Development learning journey.*
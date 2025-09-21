# 🧠 Learnify – Gamified Educational Platform

An interactive educational platform that transforms learning materials into engaging games with various question types, making learning fun, addictive, and effective.

## 🏗️ Project Structure

This project is divided into two main parts:

### 🎯 Frontend
- React-based web application
- TypeScript for type safety
- Tailwind CSS for styling
- Interactive components using `shadcn/ui`
- Located in the `frontend/` directory

### ⚙️ Backend
- Spring Boot application
- Java 17
- JWT authentication
- RESTful API endpoints
- Located in the `backend/` directory

---

## 🚀 Features

- 📚 Multiple question types: MCQs, True/False, Ordering, Matching, Fill in the Blanks
- 🌊 Wave-based gameplay with increasing difficulty
- 👤 User accounts with login, signup, and progress tracking
- ✍️ Upload your own content and auto-convert it to quizzes
- 📈 Dashboard for tracking performance and improvement areas

---

## ⚡ Getting Started

### 🖥️ Frontend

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

The frontend will be available at: [http://localhost:8080](http://localhost:8080)

---

### 🔙 Backend

1. Navigate to the backend directory:
```bash
cd backend
```

2. Start the Spring Boot application:
```bash
./mvnw spring-boot:run
```

The backend API will be available at: [http://localhost:8081/api](http://localhost:8081/api)

---

## 🔐 Authentication

The application uses **JWT-based authentication**:

- ✅ Register at: `/auth/signup`
- 🔑 Login at: `/auth/signin`
- 🔒 Use the received token in the `Authorization` header for all protected API calls

Example:
```http
Authorization: Bearer <your_token>
```

---


> 💬 _“With Learnify, learning’s not just smart – it’s f*cking fun.”_

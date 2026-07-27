# 💰 ExpenseAI

<p align="center">

<h3 align="center">
AI Powered Personal Finance Assistant
</h3>

<p align="center">
A modern full-stack personal finance management platform built using React, Spring Boot, PostgreSQL, JWT Authentication, Docker and Groq AI.
</p>

---

## 🚀 Features

### 🔐 Authentication

- Secure Login & Registration
- JWT Authentication
- Password Encryption
- Protected Routes

---

### 💸 Income Management

- Add Income
- Update Income
- Delete Income
- Income Statistics
- Income Categories

---

### 💳 Expense Management

- Add Expenses
- Update Expenses
- Delete Expenses
- Expense Categories
- Monthly Expense Statistics

---

### 🎯 Budget Management

- Monthly Budget
- Budget Utilization
- Remaining Budget
- Budget Progress Tracking

---

### 📊 Analytics

- Income vs Expense Chart
- Category-wise Expense Distribution
- Budget Usage
- Income Source Analysis

---

### 🤖 AI Assistant

Powered by **Groq AI**

Supports intelligent queries like:

- Analyze my spending
- Where am I overspending?
- Suggest financial goals
- Create a monthly budget
- Investment suggestions

---

## 🛠 Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Axios
- Recharts

### Backend

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs

### Database

- PostgreSQL

### AI

- Groq API

### DevOps

- Docker
- Docker Compose

---

# 🏗 Architecture

```text
                React Frontend
                      │
                      ▼
             Spring Boot Backend
                 │          │
                 │          ▼
                 │      Groq AI
                 │
                 ▼
            PostgreSQL
```

---

# 🤖 AI Workflow

```text
User Query
     │
     ▼
React Frontend
     │
     ▼
Spring Boot Backend
     │
     ▼
Financial Context Builder
     │
     ▼
Groq AI
     │
     ▼
AI Response
     │
     ▼
Frontend Chat
```

---

# 📸 Screenshots

## 🔐 Login

![](screenshots/login.png)

---

## 📊 Dashboard

![](screenshots/dashboard.png)

---

## 💰 Income

![](screenshots/income.png)

---

## 💳 Expense

![](screenshots/expense.png)

---

## 🎯 Budget

![](screenshots/budget.png)

---

## 📈 Analytics

![](screenshots/analytics.png)

---

## 🤖 AI Assistant

![](screenshots/ai-assistant.png)

---

# 📂 Project Structure

```text
ExpenseAI
│
├── screenshots
├── ExpenseAI_backend
├── ExpenseAI_frontend
├── docker-compose.yml
└── README.md
```

---

# 🚀 Run with Docker

```bash
docker compose up --build
```

---

# 💻 Local Setup

## Backend

```bash
cd ExpenseAI_backend

./mvnw spring-boot:run
```

---

## Frontend

```bash
cd ExpenseAI_frontend

npm install

npm run dev
```

---

# 🔑 Environment Variables

```
SPRING_DATASOURCE_URL=

SPRING_DATASOURCE_USERNAME=

SPRING_DATASOURCE_PASSWORD=

JWT_SECRET=

GROQ_API_KEY=
```

---

# 🔮 Future Enhancements

- Google OAuth
- Email Notifications
- OCR Receipt Scanner
- Export Reports
- AI Budget Forecasting
- Multi Currency Support
- Mobile App

---

# 👨‍💻 Developer

**Hemant Kumar**

- GitHub: https://github.com/hkrajput5306
- LinkedIn: https://www.linkedin.com/in/hemant-kumar-462114313

---

## ⭐ If you like this project, consider giving it a star.
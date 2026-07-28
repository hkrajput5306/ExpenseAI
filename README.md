# 💰 ExpenseAI

<h3 align="center">
AI Powered Personal Finance Assistant
</h3>

<p align="center">
A modern full-stack personal finance management platform built using React, Spring Boot, PostgreSQL, JWT Authentication, Docker, Docker Compose, and Groq AI.
</p>

---

# 🚀 Features

## 🔐 Authentication

- Secure User Registration & Login
- JWT Authentication
- Password Encryption
- Protected Routes

---

## 💸 Income Management

- Add Income
- Update Income
- Delete Income
- Income Categories
- Income Statistics

---

## 💳 Expense Management

- Add Expenses
- Update Expenses
- Delete Expenses
- Expense Categories
- Monthly Expense Analytics

---

## 🎯 Budget Management

- Monthly Budget Planning
- Budget Utilization Tracking
- Remaining Budget Monitoring
- Budget Progress Visualization

---

## 📊 Analytics

- Income vs Expense Analysis
- Category-wise Expense Distribution
- Budget Usage Analytics
- Income Source Insights

---

## 🤖 AI Financial Assistant

Powered by **Groq AI**

Supports intelligent financial queries such as:

- Analyze my spending
- Identify overspending
- Suggest saving strategies
- Generate monthly budgets
- Provide financial recommendations

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- React Router
- Axios
- Recharts

## Backend

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs

## Database

- PostgreSQL

## AI

- Groq API

## DevOps

- Docker
- Docker Compose
- Docker Hub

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
├── ExpenseAI_backend
├── ExpenseAI_frontend
├── screenshots
├── docker-compose.yml
└── README.md
```

---

# 🚀 Run with Docker (Recommended)

## Prerequisites

- Docker Desktop
- Git

## Clone the Repository

```bash
git clone https://github.com/hkrajput5306/ExpenseAI.git

cd ExpenseAI
```

## Start the Application

```bash
docker compose up
```

Docker Compose will automatically:

- Pull the backend image from Docker Hub
- Pull the frontend image from Docker Hub
- Pull the official PostgreSQL image
- Create the required containers
- Start the complete application

No installation of Java, Maven, Node.js, npm, or PostgreSQL is required.

---

## Access the Application

| Service | URL |
|----------|-----|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8080 |
| PostgreSQL | localhost:5433 |

---

## Stop the Application

```bash
docker compose down
```

---

# 🐳 Docker Images

Backend

```text
hemant05docker/expenseai-backend:latest
```

Frontend

```text
hemant05docker/expenseai-frontend:latest
```

---

# 💻 Local Development (Without Docker)

## Backend

```bash
cd ExpenseAI_backend

./mvnw spring-boot:run
```

## Frontend

```bash
cd ExpenseAI_frontend

npm install

npm run dev
```

---

# 🔑 Environment Variables

```text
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
- Multi-Currency Support
- Mobile Application

---

# 👨‍💻 Developer

**Hemant Kumar**

GitHub  
https://github.com/hkrajput5306

LinkedIn  
https://www.linkedin.com/in/hemant-kumar-462114313

---

## ⭐ If you found this project useful, consider giving it a Star.
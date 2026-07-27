# 💰 ExpenseAI - AI Powered Personal Finance Management Platform

![ExpenseAI Banner](./screenshots/banner.png)

## 🚀 Overview

**ExpenseAI** is a full-stack AI-powered personal finance management platform designed to help users track their income, manage expenses, create budgets, monitor savings goals, analyze financial patterns, and receive intelligent financial insights.

Unlike traditional expense trackers, ExpenseAI combines modern web technologies with AI capabilities to provide users with a smarter way to understand and improve their financial habits.

The application follows a production-style architecture with secure authentication, RESTful APIs, database-driven analytics, and AI-powered financial assistance.

---

# ✨ Features

## 🔐 Secure Authentication & User Management

- User registration and login
- JWT-based authentication
- Secure password encryption using BCrypt
- Protected routes
- User-specific data isolation
- Role-based authorization ready architecture


---

# 💵 Income Management

Manage and track all income sources in one place.

Features:

- Add income records
- Update income details
- Delete income records
- Categorize income
- Track income history


Supported categories:

```
SALARY
FREELANCING
BUSINESS
INVESTMENT
RENT
BONUS
OTHER
```

---

# 💸 Expense Management

Track daily expenses with detailed information.

Features:

- Add expenses
- Edit expenses
- Delete expenses
- Categorize spending
- Maintain expense history
- Analyze spending behavior


Supported categories:

```
FOOD
TRANSPORT
SHOPPING
ENTERTAINMENT
HEALTH
EDUCATION
TRAVEL
BILLS
RENT
GROCERIES
INSURANCE
INVESTMENT
OTHER
```

---

# 🎯 Budget Management

Create and manage monthly spending limits.

Features:

- Create monthly budgets
- Track budget utilization
- Calculate remaining budget
- Monitor spending progress
- Visual budget indicators


Example:

```
Monthly Budget: ₹50,000

Spent: ₹32,000

Remaining: ₹18,000
```

---

# 🏆 Savings Goals

Plan and monitor financial goals.

Users can:

- Create savings goals
- Set target amounts
- Set deadlines
- Track progress
- Update goals


Example:

```
Goal:
Buy MacBook Pro

Target Amount:
₹150000

Deadline:
December 2026
```

---

# 📊 Financial Analytics Dashboard

ExpenseAI provides meaningful financial insights through interactive analytics.

Features:

### Expense Analysis

- Category-wise expense breakdown
- Highest spending categories
- Monthly expense trends


### Financial Overview

- Total income
- Total expenses
- Savings calculation
- Budget utilization


Visual analytics help users understand their financial habits and make better decisions.

---

# 🤖 AI Financial Assistant

ExpenseAI integrates AI capabilities to provide personalized financial assistance.

The AI assistant analyzes:

- Income patterns
- Expense behavior
- Budget status
- Savings goals


Users can ask questions like:

```
How much did I spend this month?

Where am I spending the most?

How can I save more money?

What are my biggest expenses?
```

The system generates personalized financial insights based on user data.

---

# 🏗️ System Architecture


```
                        React Frontend
                              |
                              |
                         REST APIs
                              |
                              |
                     Spring Boot Backend
                              |
          ---------------------------------------
          |                  |                  |
     PostgreSQL          Spring Security      AI Layer
          |                  |                  |
       Hibernate            JWT              Groq API
          |
      JPA Repository

```

---

# 🛠️ Tech Stack

## Frontend

| Technology | Purpose |
|---|---|
| React.js | User Interface |
| Tailwind CSS | Modern Styling |
| React Router DOM | Navigation |
| Axios | API Communication |
| React Hook Form | Form Management |
| Framer Motion | Animations |
| Recharts | Data Visualization |
| Lucide React | Icons |


---

## Backend

| Technology | Purpose |
|---|---|
| Java | Programming Language |
| Spring Boot | Backend Framework |
| Spring Security | Security Layer |
| JWT | Authentication |
| Spring Data JPA | Database Operations |
| Hibernate | ORM |
| Maven | Dependency Management |


---

## Database

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational Database |
| DBeaver | Database Management |


---

## Artificial Intelligence

| Technology | Purpose |
|---|---|
| Spring AI | AI Integration |
| Groq API | Large Language Model Integration |


---

# 🔒 Security Implementation

ExpenseAI implements secure authentication using:

- JWT token-based authentication
- BCrypt password hashing
- Protected API endpoints
- User-level data authorization
- Secure request interception


Authentication Flow:

```
User Login

     ↓

Spring Security Authentication

     ↓

JWT Token Generation

     ↓

Token Stored on Client

     ↓

Authenticated API Requests

```

---

# 📂 Project Structure


## Backend

```
backend
│
├── controller
├── service
├── repository
├── entity
├── dto
├── security
├── config
└── exception

```


## Frontend

```
frontend
│
├── components
├── pages
├── services
├── context
├── routes
├── hooks
└── utils

```

---

# 🔌 API Overview


## Authentication

```
POST /api/auth/register

POST /api/auth/login
```


## Income APIs

```
GET    /api/incomes

POST   /api/incomes

PUT    /api/incomes/{id}

DELETE /api/incomes/{id}

```


## Expense APIs

```
GET    /api/expenses

POST   /api/expenses

PUT    /api/expenses/{id}

DELETE /api/expenses/{id}

```


## Budget APIs

```
GET  /api/budgets

POST /api/budgets

PUT  /api/budgets/{id}

```


## Analytics APIs

```
GET /api/analytics/category

GET /api/analytics/monthly

GET /api/analytics/financial-health

```


## AI APIs

```
POST /api/ai/chat

```

---

# ⚙️ Installation & Setup


## Clone Repository

```bash
git clone https://github.com/yourusername/ExpenseAI.git
```

---

# Backend Setup


Navigate:

```bash
cd backend
```


Configure PostgreSQL:

```properties
spring.datasource.url=YOUR_DATABASE_URL

spring.datasource.username=YOUR_USERNAME

spring.datasource.password=YOUR_PASSWORD
```


Configure AI:

```properties
groq.api.key=YOUR_API_KEY

groq.model=llama-3.3-70b-versatile

groq.base.url=https://api.groq.com/openai/v1

```


Run Backend:

```bash
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

# Frontend Setup


Navigate:

```bash
cd frontend
```


Install dependencies:

```bash
npm install
```


Create `.env`

```env
VITE_API_BASE_URL=http://localhost:8080/api

VITE_TOKEN_KEY=expenseai_token
```


Run:

```bash
npm run dev
```


Frontend runs on:

```
http://localhost:5173
```

---

# 📸 Screenshots

Add project screenshots here:


## Dashboard

![Dashboard](./screenshots/dashboard.png)


## Analytics

![Analytics](./screenshots/analytics.png)


## Income Management

![Income](./screenshots/income.png)


## Expense Management

![Expense](./screenshots/expense.png)


## AI Assistant

![AI](./screenshots/ai.png)


---

# 🚀 Future Enhancements

- Real-time financial notifications
- Smart expense search
- AI-based spending predictions
- Email financial reports
- PDF report generation
- Mobile application
- Advanced financial recommendations


---

# 📚 Learning Outcomes

Through this project, I implemented:

- Full-stack application development
- REST API design
- JWT authentication
- Database modeling
- Layered backend architecture
- AI API integration
- Data visualization
- Responsive SaaS UI development


---

# 👨‍💻 Author

## Hemant Kumar

B.Tech Computer Science Engineering (AI & ML)


GitHub:
```
https://github.com/hkrajput5306
```


LinkedIn:
```
https://www.linkedin.com/in/hemant-kumar-462114313
```


---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

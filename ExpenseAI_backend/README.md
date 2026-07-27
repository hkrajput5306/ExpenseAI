ExpenseAI — Backend
Spring Boot backend for ExpenseAI. Built to match the frontend module exactly — response field names (title, category, amount, date, method, name, target, saved, eta, etc.) mirror src/data/mockData.js in the frontend repo, so wiring them together is mostly deleting the mock data file and pointing axiosClient at this API.

Architecture
Controller → Service → Repository → PostgreSQL
Controllers are thin: validate input (@Valid), delegate to a service, wrap the result in ApiResponse<T>.
Services hold all business logic (budget warning thresholds, goal progress math, AI context assembly) and are injected via interfaces so they're easy to mock in tests.
Repositories are Spring Data JPA, with a Specification-based dynamic filter for the Expenses search endpoint (category / payment method / month / year / date range / free text — any combination, since each filter is optional).
DTOs cross every boundary; entities never leave the service layer.
src/main/java/com/expenseai/backend/
config/         SecurityConfig, CorsConfig, AiConfig (ChatClient bean)
security/       JwtUtil, JwtAuthenticationFilter, CustomUserDetailsService, SecurityUser
entity/         User, Expense, Income, Budget, SavingsGoal + enums
repository/     Spring Data JPA repos + spec/ExpenseSpecification
dto/
request/      validated inbound payloads
response/     outbound shapes, field-matched to the frontend
service/        interfaces
service/impl/   implementations
controller/     REST endpoints
ai/             FinancialContextBuilder (DB → prompt context), ParsedExpense (structured output)
exception/      GlobalExceptionHandler + typed exceptions
util/           ApiResponse<T> envelope
Why the AI integration is built this way
The backend never lets the LLM query the database directly, and it never lets the LLM do the arithmetic that matters:

FinancialContextBuilder runs plain JPA queries scoped to WHERE user_id = :userId and renders a compact text summary (current + previous month income/expenses/category breakdown/budgets). That string is injected into the system prompt. The model only ever sees one user's data, and only what's relevant.
Facts are computed in Java, narrative is written by the LLM. The monthly report's income, expenses, savings, and highest/lowest category are calculated with plain SQL aggregates — the model is only asked to write the summary paragraph and recommendations around those numbers. Spending prediction is a deterministic linear projection (current spend ÷ days elapsed × days in month), not something the model is asked to calculate.
Structured output (ChatClient.call().entity(...)) is used for insights, the monthly report narrative, and natural-language expense parsing, so responses come back as typed Java objects, not free text you have to regex out of the response.
Endpoints
All routes are prefixed with /api (see server.servlet.context-path).

Area	Method & Path	Notes
Auth	POST /auth/register	returns JWT + user
Auth	POST /auth/login	returns JWT + user
Expenses	POST /expenses	create
Expenses	PUT /expenses/{id}	update
Expenses	DELETE /expenses/{id}	delete
Expenses	GET /expenses/{id}	single
Expenses	GET /expenses	search/filter/paginate: search, category, method, month, year, startDate, endDate, page, size, sort
Income	POST /incomes, PUT /incomes/{id}, DELETE /incomes/{id}, GET /incomes
Budgets	POST /budgets, PUT /budgets/{id}, DELETE /budgets/{id}, GET /budgets?month&year	response includes status: OK | WARNING (≥80%) | EXCEEDED
Goals	POST /goals, PUT /goals/{id}, POST /goals/{id}/add-funds, DELETE /goals/{id}, GET /goals
Dashboard	GET /dashboard/summary?month&year	totalIncome, totalExpenses, savings, budgetRemaining, budgetTotal
Dashboard	GET /dashboard/trend?monthsBack=6	income vs expense line chart data
Dashboard	GET /dashboard/category-breakdown?month&year	pie chart data, colors matched to frontend tokens
Dashboard	GET /dashboard/health-score?month&year	score, label, reasons
AI	POST /ai/chat	{ message } → { reply }
AI	GET /ai/insights	3 personalized insights, grounded in real data
AI	GET /ai/monthly-report?month&year	full AI monthly report
AI	POST /ai/expenses/natural-language	{ text: "I spent ₹450 on petrol today" } → parses & saves an expense
AI	GET /ai/spending-prediction	current spend, predicted month-end, expected savings
Everything except /auth/** and the Swagger docs requires Authorization: Bearer <token>. API docs are served at /api/docs (Swagger UI) once the app is running.

Running locally
# 1. Start Postgres
docker compose up -d

# 2. Configure secrets
cp .env.example .env
# fill in JWT_SECRET and OPENAI_API_KEY

# 3. Run (env vars must be exported, or use your IDE's run config / a tool like direnv)
export $(cat .env | xargs)
mvn spring-boot:run
The app starts on http://localhost:8080, with the API under http://localhost:8080/api. Point the frontend's .env at it:

VITE_API_BASE_URL=http://localhost:8080/api
Wiring up the frontend
In expense-ai-frontend/src/context/AuthContext.jsx, uncomment the axiosClient import and replace the mock login/register bodies with the real calls (already sketched as TODO(backend) comments):

const { data } = await axiosClient.post('/auth/login', { email, password });
localStorage.setItem('expenseai_token', data.data.token);
setUser(data.data.user);
Then swap src/data/mockData.js imports on the Dashboard page for the corresponding GET /dashboard/* and GET /ai/insights calls — the response shapes are drop-in compatible.

Tests
mvn test

Includes a Spring context-load smoke test (H2, Spring AI autoconfiguration excluded so no API key is needed for tests) and focused unit tests for the budget warning/exceeded thresholds and auth failure paths.

What's next
Expense CSV/PDF export
Admin endpoints (role is already modeled — Role.ADMIN — just needs controllers)
Recurring expenses / subscriptions detection (feeds the "which subscriptions should I cancel" chat use case)
Flyway migrations instead of ddl-auto: update for real production use
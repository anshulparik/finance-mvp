AI_TOOL: ChatGPT (used to accelerate boilerplate & fix bugs)
Date: <put timestamps>

Prompts used (representative samples):

1) "Generate a minimal NestJS app.module.ts that sets up TypeORM with SQLite and three entities: User, Transaction, Budget. Include controllers & services skeletons."

2) "Write a Transaction entity for TypeORM with fields: id, userId, type('income'|'expense'), amount (float), category, description, date."

3) "Create a NestJS TransactionsService with: create, findForUser with filters (category, date range, search), update, delete, and sumForMonth returning incomes and expenses sums."

4) "Generate a minimal React TransactionForm component using Tailwind that posts to /transactions and resets form on success."

5) "Write a Dashboard React component showing income, expenses, remaining, and a Budget vs Actual list with color-coded indicators."

6) "Suggest 3 small Jest unit tests for budget arithmetic and transaction summing."

How I used the outputs:
- Copied generated boilerplate code and manually reviewed each line.
- Fixed types and integration issues (e.g., added proper TypeORM decorators, changed date formats).
- Rewrote parts where AI made optimistic assumptions (e.g., auth). Documented areas to secure later.

Notes:
- All AI-generated sections are commented in code with `// AI-ASSIST` comment in the repository where appropriate.

# Finance MVP (2-hour assessment) — Rex Finance

## What this repo contains
Minimal personal finance tracker MVP with budgets, transactions, dashboard, and charts.

## Features implemented (MUST HAVE)
- Add/edit/delete transactions (income/expense) with date, amount, description, category.
- Create monthly budgets by category and limit.
- Dashboard: total income, total expense, remaining balance.
- Budget vs Actual with color indicators.
- Pie chart (expense by category) and bar chart (monthly expense trend).
- Transaction search & simple filters.

## Should-have chosen
1. Budget vs Actual Comparison — high impact for users to see overspend.
2. Data Visualization — immediate insights, low effort with Chart.js.
3. Transaction Search & Filter — essential for querying transactions.

## Tech stack
- Frontend: React + Tailwind
- Backend: NestJS + TypeORM + SQLite (quick local persistence)
- Charts: Chart.js (react-chartjs-2)
- Testing: Jest (backend)

## Setup (3 commands)
1. `git clone <repo> && cd finance-mvp`
2. `cd backend && npm install`
3. `npm run start` (from `backend` folder)  
Open the frontend in a separate terminal:
- `cd frontend && npm install && npm run start`

> Backend runs on `http://localhost:4000`. Frontend (Vite) typically runs on `http://localhost:5173`.

## Quick demo user
- The demo uses a simplified user context: `userId:1` (no password). This saves time; replace with OAuth later.

## Tests
Run in backend:


## What I skipped and why
- Google OAuth: would require provider credentials and extra time; swapped for simple demo login. Easy to replace later.
- Recurring transactions, CSV export, mobile camera scan: valuable but outside 2-hour MVP scope.
- Multi-account support: adds data model complexity; can add with similar patterns.

## AI usage
See `AI_PROMPTS.md` for the prompts used and how AI outputs were integrated. AI generated boilerplate and components were reviewed and adapted.

## Next steps (with more time)
- UI Enahancements
- Replace simplified auth with Google OAuth + JWT.
- Add recurring transaction scheduler and CSV import/export.
- Add account management and transaction reconciliation.
- Improve test coverage and end-to-end tests.



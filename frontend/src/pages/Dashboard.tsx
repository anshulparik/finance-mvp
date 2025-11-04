import React, { useEffect, useState } from "react";
import Charts from "../components/Charts";

export default function Dashboard({ user }: any) {
  const [summary, setSummary] = useState({ incomes: 0, expenses: 0 });
  const [budgets, setBudgets] = useState([]);
  const month = new Date().toISOString().slice(0, 7);

  useEffect(() => {
    fetch(`http://localhost:4000/transactions/summary/${user.userId}/${month}`)
      .then((r) => r.json())
      .then(setSummary);
    fetch(`http://localhost:4000/budgets?userId=${user.userId}&month=${month}`)
      .then((r) => r.json())
      .then(setBudgets);
  }, [user]);

  const remaining = summary.incomes - summary.expenses;
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Income (this month)</h3>
          <div className="text-2xl font-semibold">
            ₹ {summary.incomes.toFixed(2)}
          </div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Expenses (this month)</h3>
          <div className="text-2xl font-semibold">
            ₹ {summary.expenses.toFixed(2)}
          </div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Remaining</h3>
          <div className="text-2xl font-semibold">₹ {remaining.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Budget vs Actual</h3>
          {budgets.length === 0 && (
            <div className="text-sm text-gray-500">
              No budgets set for this month.
            </div>
          )}
          {budgets.map((b: any) => (
            <BudgetLine
              key={b.id}
              budget={b}
              userId={user.userId}
              month={month}
            />
          ))}
        </div>

        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Charts</h3>
          <Charts user={user} month={month} />
        </div>
      </div>
    </div>
  );
}

function BudgetLine({ budget, userId, month }: any) {
  const [spent, setSpent] = React.useState(0);
  React.useEffect(() => {
    fetch(
      `http://localhost:4000/transactions?userId=${userId}&category=${encodeURIComponent(
        budget.category
      )}&from=${month}-01&to=${month}-31`
    )
      .then((r) => r.json())
      .then((list) =>
        setSpent(
          list.reduce((s: any, t: any) => s + (t.type === "expense" ? t.amount : 0), 0)
        )
      );
  }, [budget, userId, month]);

  const pct = Math.min(100, (spent / budget.limit) * 100);
  const color =
    pct >= 100
      ? "text-red-600"
      : pct > 80
      ? "text-yellow-600"
      : "text-green-600";

  return (
    <div className="mb-2">
      <div className="flex justify-between">
        <div>{budget.category}</div>
        <div className={`${color}`}>
          ₹ {spent.toFixed(2)} / ₹ {budget.limit.toFixed(2)} ({pct.toFixed(0)}%)
        </div>
      </div>
      <div className="w-full bg-gray-200 h-2 rounded mt-1">
        <div
          className="h-2 rounded"
          style={{
            width: `${pct}%`,
            background:
              pct >= 100 ? "#f87171" : pct > 80 ? "#f59e0b" : "#10b981",
          }}
        />
      </div>
    </div>
  );
}

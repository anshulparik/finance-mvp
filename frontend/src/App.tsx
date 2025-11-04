import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";

export default function App() {
  const [user, setUser] = useState({ userId: 1, username: "demo" }); // demo user
  const [page, setPage] = useState("dashboard");
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Rex Finance (MVP)</h1>
        <nav>
          <button onClick={() => setPage("dashboard")} className="mr-2">
            Dashboard
          </button>
          <button onClick={() => setPage("transactions")} className="mr-2">
            Transactions
          </button>
          <button onClick={() => setPage("budgets")}>Budgets</button>
        </nav>
      </header>

      <main>
        {page === "dashboard" && <Dashboard user={user} />}
        {page === "transactions" && <Transactions user={user} />}
        {page === "budgets" && <Budgets user={user} />}
      </main>
    </div>
  );
}

import { useState } from "react";
export default function BudgetForm({ onSaved, user, month }: any) {
  const [payload, setPayload] = useState({
    userId: user.userId,
    month,
    category: "",
    limit: 0,
  });
  function save() {
    fetch("http://localhost:4000/budgets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(() => onSaved && onSaved());
  }
  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="grid grid-cols-3 gap-2">
        <input
          placeholder="Category"
          value={payload.category}
          onChange={(e) => setPayload({ ...payload, category: e.target.value })}
          className="p-2 border"
        />
        <input
          placeholder="Limit"
          type="number"
          value={payload.limit}
          onChange={(e) =>
            setPayload({ ...payload, limit: Number(e.target.value) })
          }
          className="p-2 border"
        />
        <button onClick={save} className="p-2 bg-blue-600 text-white rounded">
          Set Budget
        </button>
      </div>
    </div>
  );
}

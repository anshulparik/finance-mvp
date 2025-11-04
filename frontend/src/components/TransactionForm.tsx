import { useState } from "react";
export default function TransactionForm({ onSaved, user }: any) {
  const [payload, setPayload] = useState({
    userId: user.userId,
    date: new Date().toISOString().slice(0, 10),
    type: "expense",
    amount: 0,
    category: "",
    description: "",
  });

  function save() {
    fetch("http://localhost:4000/transactions", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { "Content-Type": "application/json" },
    }).then(() => {
      onSaved && onSaved();
      setPayload({ ...payload, amount: 0, description: "" });
    });
  }
  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="grid grid-cols-2 gap-2">
        <input
          placeholder="Date"
          value={payload.date}
          onChange={(e) => setPayload({ ...payload, date: e.target.value })}
          className="p-2 border"
        />
        <select
          value={payload.type}
          onChange={(e) => setPayload({ ...payload, type: e.target.value })}
          className="p-2 border"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          placeholder="Amount"
          value={payload.amount}
          onChange={(e) =>
            setPayload({ ...payload, amount: Number(e.target.value) })
          }
          className="p-2 border"
        />
        <input
          placeholder="Category"
          value={payload.category}
          onChange={(e) => setPayload({ ...payload, category: e.target.value })}
          className="p-2 border"
        />
        <input
          placeholder="Description"
          value={payload.description}
          onChange={(e) =>
            setPayload({ ...payload, description: e.target.value })
          }
          className="col-span-2 p-2 border"
        />
      </div>
      <div className="mt-2">
        <button onClick={save} className="p-2 bg-green-600 text-white rounded">
          Save Transaction
        </button>
      </div>
    </div>
  );
}

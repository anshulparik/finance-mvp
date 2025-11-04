import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm";

export default function Transactions({ user }: any) {
  const [list, setList] = useState([]);
  const [q, setQ] = useState({ search: "", category: "" });

  function fetchList() {
    const qs = new URLSearchParams({ userId: user.userId, ...q }).toString();
    fetch(`http://localhost:4000/transactions?${qs}`)
      .then((r) => r.json())
      .then(setList);
  }

  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div>
      <div className="mb-4">
        <TransactionForm onSaved={fetchList} user={user} />
      </div>
      <div className="mb-4">
        <input
          placeholder="Search description"
          value={q.search}
          onChange={(e) => setQ({ ...q, search: e.target.value })}
          className="mr-2 p-2 border rounded"
        />
        <input
          placeholder="Category"
          value={q.category}
          onChange={(e) => setQ({ ...q, category: e.target.value })}
          className="mr-2 p-2 border rounded"
        />
        <button
          onClick={fetchList}
          className="p-2 bg-blue-600 text-white rounded inline-block"
        >
          Search
        </button>
      </div>

      <div className="bg-white rounded shadow p-4 border-2 my-3">
        <table className="w-full">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t: any) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.type}</td>
                <td>₹ {t.amount.toFixed(2)}</td>
                <td>{t.category}</td>
                <td>{t.description}</td>
                <td>
                  <button
                    onClick={() => {
                      fetch(`http://localhost:4000/transactions/${t.id}`, {
                        method: "DELETE",
                      }).then(() => fetchList());
                    }}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


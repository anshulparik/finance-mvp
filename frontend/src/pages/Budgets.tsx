import { useEffect, useState } from "react";
import BudgetForm from "../components/BudgetForm";
export default function Budgets({ user }: any) {
  const month = new Date().toISOString().slice(0, 7);
  const [list, setList] = useState([]);
  function fetchList() {
    fetch(`http://localhost:4000/budgets?userId=${user.userId}&month=${month}`)
      .then((r) => r.json())
      .then(setList);
  }
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div>
      <BudgetForm onSaved={fetchList} user={user} month={month} />
      <div className="mt-4 bg-white rounded shadow p-4">
        {list.map((b: any) => (
          <div key={b.id} className="flex justify-between border-b py-2">
            <div>{b.category}</div>
            <div>₹ {b.limit.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import Chart from "chart.js/auto";

export default function Charts({ user, month }) {
  const [byCategory, setByCategory] = useState({});
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    fetch(
      `http://localhost:4000/transactions?userId=${user.userId}&from=${month}-01&to=${month}-31`
    )
      .then((r) => r.json())
      .then((list) => {
        const cat = {};
        list.forEach((t) => {
          if (t.type === "expense")
            cat[t.category] = (cat[t.category] || 0) + t.amount;
        });
        setByCategory(cat);
      });
    // monthly trend (very simple sample): call summary for last 6 months
    const months = Array.from({ length: 6 }).map((_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (5 - i));
      return d.toISOString().slice(0, 7);
    });
    Promise.all(
      months.map((m) =>
        fetch(`http://localhost:4000/transactions/summary/${user.userId}/${m}`)
          .then((r) => r.json())
          .then((s) => ({ month: m, expenses: s.expenses }))
      )
    ).then(setMonthly);
  }, [user, month]);

  const pie = {
    labels: Object.keys(byCategory),
    datasets: [{ data: Object.values(byCategory) }],
  };
  const bar = {
    labels: monthly.map((m) => m.month),
    datasets: [{ label: "Expenses", data: monthly.map((m) => m.expenses) }],
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="font-semibold">Expense breakdown</h4>
        <div style={{ height: 250 }}>
          <Pie data={pie} />
        </div>
      </div>
      <div>
        <h4 className="font-semibold">Monthly trend</h4>
        <div style={{ height: 250 }}>
          <Bar data={bar} />
        </div>
      </div>
    </div>
  );
}

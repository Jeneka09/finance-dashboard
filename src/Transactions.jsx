import React, { useState } from "react";

export default function Transactions({ data, setData, role }) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(d => d.category.toLowerCase().includes(search.toLowerCase()));

  const addTransaction = () => {
    const newItem = {
      id: Date.now(),
      date: "2026-04-05",
      amount: 300,
      category: "Food",
      type: "expense"
    };
    setData([...data, newItem]);
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl mb-2">Transactions</h2>

      <input
        placeholder="Search category"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-2"
      />

      {role === "admin" && (
        <button onClick={addTransaction} className="ml-2 bg-blue-500 text-white p-2">
          Add
        </button>
      )}

      <table className="w-full border mt-2">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(item => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.amount}</td>
              <td>{item.category}</td>
              <td>{item.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

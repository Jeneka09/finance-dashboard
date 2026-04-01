import React from "react";

export default function Summary({ data }) {
  const income = data.filter(d => d.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = data.filter(d => d.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      <div className="p-4 bg-green-200">Balance: ₹{balance}</div>
      <div className="p-4 bg-blue-200">Income: ₹{income}</div>
      <div className="p-4 bg-red-200">Expense: ₹{expense}</div>
    </div>
  );
}
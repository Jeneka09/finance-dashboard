import React from "react";

export default function Insights({ data }) {
  const categoryTotals = {};

  data.forEach(d => {
    if (d.type === "expense") {
      categoryTotals[d.category] = (categoryTotals[d.category] || 0) + d.amount;
    }
  });

  const highest = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="p-4 bg-yellow-100">
      <h2 className="text-xl">Insights</h2>
      {highest && <p>Highest spending: {highest[0]} (₹{highest[1]})</p>}
    </div>
  );
}
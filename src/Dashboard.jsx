import React, { useState } from "react";
import Summary from "./Summary";
import Transactions from "./Transactions";
import Charts from "./Charts";
import Insights from "./Insights";

const initialData = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", amount: 1000, category: "Shopping", type: "expense" }
];

export default function Dashboard({ role }) {
  const [transactions, setTransactions] = useState(initialData);

  return (
    <div>
      <Summary data={transactions} />
      <Charts data={transactions} />
      <Transactions data={transactions} setData={setTransactions} role={role} />
      <Insights data={transactions} />
    </div>
  );
}

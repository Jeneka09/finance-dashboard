import React from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function Charts({ data }) {

  const categoryData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = { name: item.category, value: 0 };
      }
      acc[item.category].value += item.amount;
      return acc;
    }, {})
  );

  return (
    <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
      
      {/* Pie Chart */}
      <PieChart width={300} height={300}>
        <Pie data={categoryData} dataKey="value" outerRadius={100}>
          {categoryData.map((_, index) => (
            <Cell key={index} />
          ))}
        </Pie>
      </PieChart>

      {/* Bar Chart */}
      <BarChart width={300} height={300} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="amount" />
      </BarChart>

    </div>
  );
}
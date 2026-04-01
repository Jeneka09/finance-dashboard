import React, { useState } from "react";
import Dashboard from "./Dashboard";

export default function App() {
  const [role, setRole] = useState("viewer");

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="mb-4 border p-2"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <Dashboard role={role} />
    </div>
  );
}

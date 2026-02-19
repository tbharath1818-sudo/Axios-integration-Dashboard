import React from "react";
import Card from "../components/card";

function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: 20 }}>
        <Card title="Users" value="130" />
        <Card title="Orders" value="75" />
        <Card title="Revenue" value="$5600" />
      </div>
    </div>
  );
}

export default Dashboard;
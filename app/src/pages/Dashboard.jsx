import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartBox from "../components/ChartBox";
import "../index.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="cards">
          <Card title="Profit" value="$12,895.5" change="+14%" />
          <ChartBox />
          <Card title="Activity" value="+13%" change="Since last week" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

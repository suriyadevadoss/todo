import React from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", uv: 3000 },
  { name: "Tue", uv: 2000 },
  { name: "Wed", uv: 4000 },
  { name: "Thu", uv: 5000 },
  { name: "Fri", uv: 2500 },
  { name: "Sat", uv: 4000 },
];

function ChartBox() {
  return (
    <div className="chart-box">
      <h4>Sales Report</h4>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="uv" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartBox;

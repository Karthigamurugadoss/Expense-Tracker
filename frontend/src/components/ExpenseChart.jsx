
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ExpenseChart({ transactions }) {
  const monthlyData = {};

  transactions.forEach((item) => {
    const date = new Date(item.date);
    const month = date.toLocaleString("en-IN", { month: "short" });

    if (!monthlyData[month]) {
      monthlyData[month] = { income: 0, expense: 0 };
    }

    monthlyData[month][item.type] += Number(item.amount);
  });

  const data = {
    labels: Object.keys(monthlyData),
    datasets: [
      {
        label: "Income",
        data: Object.values(monthlyData).map((item) => item.income),
        backgroundColor: "#16a34a"
      },
      {
        label: "Expenses",
        data: Object.values(monthlyData).map((item) => item.expense),
        backgroundColor: "#ef4444"
      }
    ]
  };

  return (
    <div className="chart-container">
      <h2>Monthly Income & Expenses</h2>
      <Bar
        data={data}
        options={{
          responsive: true,
          maintainAspectRatio: false
        }}
      />
    </div>
  );
}

export default ExpenseChart;

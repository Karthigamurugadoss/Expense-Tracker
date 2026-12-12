import React from "react";

function SummaryCard({ title, amount, color, icon }) {
  return (
    <div className="card">
      <h3>{icon} {title}</h3>
      <h2 style={{ color: color }}>
        ₹{Number(amount || 0).toLocaleString("en-IN")}
      </h2>
    </div>
  );
}

export default SummaryCard;
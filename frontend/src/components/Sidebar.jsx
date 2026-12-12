
import React from "react";
import { LayoutDashboard, Wallet, ChartColumn } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Expense Tracker</h2>

      <nav>
        <a href="#dashboard">
          <LayoutDashboard size={18} /> Dashboard
        </a>

        <a href="#transactions">
          <Wallet size={18} /> Transactions
        </a>

        <a href="#reports">
          <ChartColumn size={18} /> Reports
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;


import React, { useEffect, useState } from "react";
import axios from "axios";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

const API_URL = `${import.meta.env.VITE_API_URL}/transactions`;

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setError("");
      const response = await axios.get(API_URL);
      setTransactions(response.data);
    } catch (err) {
      setError("Unable to load transactions. Check your backend and database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (data) => {
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, data);
      setEditingId(null);
    } else {
      await axios.post(API_URL, data);
    }

    await fetchTransactions();
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchTransactions();
    } catch (err) {
      alert("Unable to delete transaction.");
    }
  };

  const editTransaction = (item) => {
    setEditingId(item._id);
    window.dispatchEvent(
      new CustomEvent("editTransaction", { detail: item })
    );
  };

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="dashboard" id="dashboard">
      <header>
        <h1>Dashboard</h1>
        <p>Manage your income and expenses in one place.</p>
      </header>

      <section className="summary-cards">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          color="#2563eb"
          icon="💰"
        />

        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          color="#16a34a"
          icon="📈"
        />

        <SummaryCard
          title="Total Expenses"
          amount={totalExpenses}
          color="#ef4444"
          icon="📉"
        />
      </section>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading transactions...</p>
      ) : (
        <>
          <TransactionForm
            onAdd={addTransaction}
            editingId={editingId}
            transactions={transactions}
            onCancel={() => setEditingId(null)}
          />

          <div id="transactions">
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
              onEdit={editTransaction}
            />
          </div>

          <div id="reports">
            <ExpenseChart transactions={transactions} />
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;

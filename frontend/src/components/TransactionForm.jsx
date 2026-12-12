
import React, { useEffect, useState } from "react";

const initialForm = {
  title: "",
  amount: "",
  type: "expense",
  category: "",
  date: new Date().toISOString().slice(0, 10),
  description: ""
};

function TransactionForm({ onAdd, editingId, transactions, onCancel }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingId) {
      const item = transactions.find((t) => t._id === editingId);

      if (item) {
        setForm({
          title: item.title,
          amount: item.amount,
          type: item.type,
          category: item.category,
          date: new Date(item.date).toISOString().slice(0, 10),
          description: item.description || ""
        });
      }
    } else {
      setForm(initialForm);
    }
  }, [editingId, transactions]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.category.trim() || Number(form.amount) <= 0) {
      alert("Please enter valid transaction details.");
      return;
    }

    try {
      await onAdd({ ...form, amount: Number(form.amount) });
      setForm(initialForm);
    } catch (error) {
      alert("Unable to save transaction.");
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>{editingId ? "Edit Transaction" : "Add Transaction"}</h2>

      <input
        name="title"
        placeholder="Transaction title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <input
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
      />

      <input
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
      />

      <button type="submit">
        {editingId ? "Update Transaction" : "Add Transaction"}
      </button>

      {editingId && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default TransactionForm;

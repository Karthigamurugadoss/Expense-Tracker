
import React from "react";

function TransactionList({ transactions, onDelete, onEdit }) {
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="transaction-list">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions found. Add your first transaction!</p>
      ) : (
        <div className="transaction-container">
          {transactions.map((item) => (
            <div className="transaction-item" key={item._id}>
              <div className="transaction-info">
                <h3>{item.title}</h3>

                <p>
                  {item.category} | {formatDate(item.date)}
                </p>

                {item.description && (
                  <p>{item.description}</p>
                )}
              </div>

              <div className="transaction-details">
                <h3
                  style={{
                    color:
                      item.type === "income" ? "green" : "red",
                  }}
                >
                  {item.type === "income" ? "+" : "-"}₹
                  {Number(item.amount).toLocaleString("en-IN")}
                </h3>

                <span>{item.type}</span>

                <div className="transaction-actions">
                  <button onClick={() => onEdit(item)}>
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;


import React, { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState(0);
  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };
  useEffect(() => {
    fetchExpenses();
  }, []);
  const addExpense = async (expense) => {
    try {
      await axios.post("http://localhost:5001/api/expenses", {
        ...expense,
        amount: Number(expense.amount),
      });
      fetchExpenses();

    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };
  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/expenses/${id}`);
      fetchExpenses(); 
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const totalSpent = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );
  const balance = income - totalSpent;

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">
        💰 Expense Tracker App
      </h1>

      {/* Income Input */}
      <div className="income-box bg-white p-4 rounded shadow mb-4 max-w-md mx-auto">
        <label className="block font-medium mb-2">Total Income:</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          placeholder="Enter your total income"
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Summary */}
      <div className="summary-box bg-white p-4 rounded shadow mb-6 max-w-md mx-auto">
        <p>
          <strong>Income:</strong> ₹{income}
        </p>
        <p>
          <strong>Total Spent:</strong> ₹{totalSpent}
        </p>
        <p>
          <strong>Balance:</strong> ₹{balance}
        </p>
      </div>

      {/* Expense Form */}
      <ExpenseForm addExpense={addExpense} />

      {/* Expense List */}
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;

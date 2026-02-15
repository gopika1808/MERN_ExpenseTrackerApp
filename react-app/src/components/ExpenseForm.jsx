import { useState } from "react";
import "./ExpenseForm.css";

const ExpenseForm = ({ addExpense }) => {
  const [form, setForm] = useState({
    category: "", 
    amount: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.category || form.category === "select one" || !form.amount || !form.date) {
      alert("Please fill in all fields correctly!");
      return;
    }
    
    addExpense(form);
  
    setForm({ category: "", amount: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form animate-form">
      <div className="form-row">
        <label>Category:</label>
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="">-- select one --</option>
          <optgroup label="Essentials">
            <option>Food & Beverage 🍔</option>
            <option>Transport 🚗</option>
            <option>Healthcare 🏥</option>
          </optgroup>
          <optgroup label="Bills & Utilities">
            <option>Phone Bill 📱</option>
            <option>Electricity Bill 💡</option>
            <option>Water Bill 🚰</option>
            <option>Internet Bill 🌐</option>
          </optgroup>
          <optgroup label="Finance">
            <option>EMI 💳</option>
            <option>Loan Payment 🏦</option>
            <option>Insurance 🛡</option>
          </optgroup>
          <optgroup label="Education">
            <option>College/School Fee 🎓</option>
            <option>Books & Stationery 📚</option>
            <option>Courses/Training 🖥</option>
          </optgroup>
          <optgroup label="Lifestyle">
            <option>Shopping 🛍</option>
            <option>Entertainment 🎬</option>
            <option>Travel ✈</option>
          </optgroup>
          <optgroup label="Other">
            <option>Miscellaneous 🎯</option>
          </optgroup>
        </select>
      </div>

      <div className="form-row">
        <label>Amount:</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <label>Date:</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="add-expense-btn">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
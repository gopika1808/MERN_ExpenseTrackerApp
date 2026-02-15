import "./ExpenseList.css";

const ExpenseList = ({ expenses, deleteExpense }) => {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  if (expenses.length === 0) {
    return <p className="no-expenses">✨ No expenses added yet. Start tracking!</p>;
  }

  return (
    <div className="expense-list-container">
      <h2 className="expense-title">📊 Expenses List</h2>

      <table className="expense-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp._id}>
              <td>{exp.category}</td>
              <td className="amount">₹{exp.amount}</td>
              <td>{new Date(exp.date).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={() => deleteExpense(exp._id)}
                  className="delete-btn"
                  title="Delete Expense"
                >
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="total-row">
            <td colSpan="1">TOTAL</td>
            <td colSpan="3" style={{ textAlign: "left", paddingLeft: "45px" }}>
               ₹{total}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ExpenseList;
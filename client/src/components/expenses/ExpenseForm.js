// src/components/expenses/ExpenseForm.js
import React, { useState } from 'react';
import { toast } from 'react-toastify';

// 1. Accept the onAddExpense function as a prop from the parent component.
function ExpenseForm({ onAddExpense }) {
  // State for the form fields remains the same.
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Food',
    date: '',
    description: '',
  });

  const { amount, category, date, description } = formData;

  // The onChange handler for inputs remains the same.
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // 2. The onSubmit handler is simplified.
  const onSubmit = (e) => {
    e.preventDefault();

    // Basic validation still happens here.
    if (!amount || !date) {
        toast.error('Please add an amount and date');
        return;
    }

    // 3. Call the function passed down from the dashboard, sending the form data up.
    onAddExpense(formData);
    
    // 4. Clear the form fields locally after submission.
    setFormData({ amount: '', category: 'Food', date: '', description: '' });
  };

  // The JSX for the form itself does not need to change.
  return (
    <section className="form-container" style={{ maxWidth: '800px', margin: '30px auto' }}>
      <h2 className="heading">Add a New Expense</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            name="amount"
            id="amount"
            value={amount}
            onChange={onChange}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            name="date"
            id="date"
            value={date}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            name="category"
            id="category"
            value={category}
            onChange={onChange}
          >
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="description">Description (Optional)</label>
          <input
            type="text"
            name="description"
            id="description"
            value={description}
            onChange={onChange}
            placeholder="e.g., Coffee with friends"
          />
        </div>
        <div className="form-group">
          <button type="submit" className="btn btn-block">
            Add Expense
          </button>
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
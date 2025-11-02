// src/components/modals/EditExpenseModal.js
import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';

// Set the root element for the modal for accessibility
Modal.setAppElement('#root');

function EditExpenseModal({ isOpen, onRequestClose, expense, onUpdate }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    date: '',
    description: '',
  });

  // When the modal opens, pre-fill the form with the selected expense's data
  useEffect(() => {
    if (expense) {
      setFormData({
        amount: expense.amount,
        category: expense.category,
        date: new Date(expense.date).toISOString().split('T')[0], // Format date for input
        description: expense.description || '',
      });
    }
  }, [expense]);

  const { amount, category, date, description } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    onUpdate(expense._id, formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={customModalStyles}
      contentLabel="Edit Expense"
    >
      <div className="form-container">
        <h2 className="heading">Edit Expense</h2>
        <form onSubmit={onSubmit}>
          {/* Form fields are identical to ExpenseForm */}
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input type="number" name="amount" value={amount} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input type="date" name="date" value={date} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select name="category" value={category} onChange={onChange}>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input type="text" name="description" value={description} onChange={onChange} />
          </div>
          <div className="form-group-row">
            <button type="button" className="btn btn-secondary" onClick={onRequestClose}>Cancel</button>
            <button type="submit" className="btn">Save Changes</button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

// Custom styles to make the modal match our dark theme
const customModalStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        background: 'none',
        border: 'none',
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        zIndex: 1000,
    },
};

export default EditExpenseModal;
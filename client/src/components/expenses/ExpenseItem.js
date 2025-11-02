// src/components/expenses/ExpenseItem.js
import React from 'react';
// 1. Import the FaEdit icon
import { FaTrash, FaEdit } from 'react-icons/fa';

// 2. Add 'onEdit' to the list of props the component receives
function ExpenseItem({ expense, onDelete, onEdit }) {
  return (
    <div className="expense-item">
      <div className="expense-item__date">
         {new Date(expense.date).toLocaleDateString('en-US', { month: 'long', day: '2-digit' })}
      </div>
      <div className="expense-item__description">
        <h4>{expense.category}</h4>
        {/* Check if description exists before rendering */}
        {expense.description && <p>{expense.description}</p>}
      </div>
      <div className="expense-item__price">${expense.amount.toFixed(2)}</div>
      
      {/* 3. Create a container for the action buttons */}
      <div className="expense-item__actions">
        {/* Edit Button */}
        <button onClick={() => onEdit(expense)} className="action-btn edit-btn">
          <FaEdit />
        </button>
        {/* Delete Button (no changes to its logic) */}
        <button onClick={() => onDelete(expense._id)} className="action-btn delete-btn">
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;
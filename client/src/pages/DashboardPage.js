// src/pages/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import expenseService from '../services/expenseService';
import ExpenseForm from '../components/expenses/ExpenseForm';
import ExpenseItem from '../components/expenses/ExpenseItem';
// 1. Import the new modal component
import EditExpenseModal from '../components/modals/EditExpenseModal';

function DashboardPage() {
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Add state to manage the modal and the expense being edited
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);

  // User and token logic (no changes)
  const user = JSON.parse(localStorage.getItem('user'));
  const token = user?.token;

  // Fetching expenses logic (no changes)
  useEffect(() => {
    if (!token) {
        setIsLoading(false);
        toast.error('Authentication error. Please log in again.');
        return;
    }
    const fetchExpenses = async () => {
      try {
        const data = await expenseService.getExpenses(token);
        const sortedData = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setExpenses(sortedData);
      } catch (error) {
        toast.error(error.message || 'Failed to fetch expenses');
      } finally {
        setIsLoading(false);
      }
    };
    fetchExpenses();
  }, [token]);

  // Adding an expense logic (no changes)
  const handleAddExpense = async (expenseData) => {
    try {
      const newExpense = await expenseService.createExpense(expenseData, token);
      setExpenses((prevExpenses) => 
        [newExpense, ...prevExpenses].sort((a, b) => new Date(b.date) - new Date(a.date))
      );
      toast.success('Expense added!');
    } catch (error) {
      toast.error(error.message || 'Failed to add expense');
    }
  };

  // Deleting an expense logic (no changes)
  const handleDeleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await expenseService.deleteExpense(id, token);
        setExpenses(expenses.filter((expense) => expense._id !== id));
        toast.success('Expense deleted.');
      } catch (error) {
        toast.error(error.message || 'Failed to delete expense');
      }
    }
  };
  
  // 3. --- NEW: Handlers for the Edit Modal ---
  const handleOpenEditModal = (expense) => {
    setSelectedExpense(expense);
    setIsModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsModalOpen(false);
    setSelectedExpense(null);
  };

  const handleUpdateExpense = async (id, updatedData) => {
    try {
      const updatedExpense = await expenseService.updateExpense(id, updatedData, token);
      
      // Find and update the expense in the local state to see changes immediately
      setExpenses(
        expenses.map((expense) =>
          expense._id === id ? { ...expense, ...updatedExpense } : expense
        )
      );
      
      toast.success('Expense updated successfully!');
      handleCloseEditModal(); // Close modal on success
    } catch (error) {
      toast.error(error.message || 'Failed to update expense');
    }
  };


  // Grouping expenses logic (no changes)
  const groupedExpenses = expenses.reduce((acc, expense) => {
    const month = new Date(expense.date).toLocaleString('en-US', { month: 'long', year: 'numeric' });
    if (!acc[month]) {
      acc[month] = [];
    }
    acc[month].push(expense);
    return acc;
  }, {});

  if (isLoading) return <div className="page-content"><h2>Loading...</h2></div>;

  return (
    <div className="page-content" style={{ width: '90%', maxWidth: '1000px' }}>
      <section className="heading">
        <h1>Welcome, {user?.name}!</h1>
        <p>This is your expense dashboard.</p>
      </section>

      <ExpenseForm onAddExpense={handleAddExpense} />

      <section className="expense-list">
        <h2>Your Expenses</h2>
        {expenses.length > 0 ? (
          Object.keys(groupedExpenses).map((month) => (
            <div key={month}>
              <h3 className="month-header">{month}</h3>
              {groupedExpenses[month].map((expense) => (
                <ExpenseItem
                  key={expense._id}
                  expense={expense}
                  onDelete={handleDeleteExpense}
                  // 4. Pass the edit handler down to each item
                  onEdit={handleOpenEditModal}
                />
              ))}
            </div>
          ))
        ) : (
          <h3>You have not added any expenses yet.</h3>
        )}
      </section>

      {/* 5. Conditionally render the modal outside the list */}
      {/* It will only appear when 'isModalOpen' is true */}
      {selectedExpense && (
        <EditExpenseModal
          isOpen={isModalOpen}
          onRequestClose={handleCloseEditModal}
          expense={selectedExpense}
          onUpdate={handleUpdateExpense}
        />
      )}
    </div>
  );
}

export default DashboardPage;
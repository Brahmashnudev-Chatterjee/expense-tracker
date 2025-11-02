// src/services/expenseService.js
import axios from 'axios';

const API_URL = 'http://51.20.78.250:5000/api/expenses/';
// === Create a new expense === (No changes)
const createExpense = async (expenseData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(API_URL, expenseData, config);
  return response.data;
};

// === Get user expenses === (No changes)
const getExpenses = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.get(API_URL, config);
  return response.data;
};

// === 1. NEW: Update an existing expense ===
const updateExpense = async (id, expenseData, token) => {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    // Send a PUT request to the specific expense endpoint (e.g., /api/expenses/some_id)
    const response = await axios.put(API_URL + id, expenseData, config);
    return response.data;
  };


// === Delete a user expense === (No changes)
const deleteExpense = async (expenseId, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    
    const response = await axios.delete(API_URL + expenseId, config);
    return response.data;
};


const expenseService = {
  createExpense,
  getExpenses,
  updateExpense, // 2. Export the new function
  deleteExpense,
};

export default expenseService;
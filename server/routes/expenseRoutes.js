// routes/expenseRoutes.js
const express = require('express');
const router = express.Router();
const {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');

const { protect } = require('../middleware/authMiddleware');

// Apply the 'protect' middleware to all routes in this file
// Any request to these endpoints must include a valid token

// Route to get all expenses and add a new expense
router.route('/').get(protect, getExpenses).post(protect, addExpense);

// Route to update and delete a specific expense by its ID
router.route('/:id').put(protect, updateExpense).delete(protect, deleteExpense);

module.exports = router;
// models/Expense.js
const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    // This creates a reference to the User model.
    // It connects each expense to the user who created it.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // The model to link to
    },
    date: {
      type: Date,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Food', 'Transport', 'Utilities', 'Entertainment', 'Other'], // Predefined list of allowed values
    },
    description: {
      type: String,
      required: false, // This field is optional
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
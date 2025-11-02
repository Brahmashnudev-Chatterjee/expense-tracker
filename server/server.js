// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes'); // <-- Import expense routes
const cors = require('cors');
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Use the auth and expense routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes); // <-- Use expense routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
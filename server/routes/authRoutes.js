// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController.js');

// Route for user registration
// Corresponds to POST http://localhost:5000/api/auth/register
router.post('/register', registerUser);

// Route for user login
// Corresponds to POST http://localhost:5000/api/auth/login
router.post('/login', loginUser);

module.exports = router;
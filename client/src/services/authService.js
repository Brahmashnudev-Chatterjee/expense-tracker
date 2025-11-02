// src/services/authService.js
import axios from 'axios';

// The URL of our backend server's authentication API
const API_URL = 'http://51.20.78.250:5000/api/auth/';

/**
 * Register a new user by sending their data to the backend.
 * @param {object} userData - The user's name, email, and password.
 */
const register = async (userData) => {
  try {
    // Make the POST request to the '/register' endpoint
    const response = await axios.post(API_URL + 'register', userData);

    // If the request is successful, the backend sends back user data (including the token).
    // We then store this user object in the browser's localStorage.
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    // If the backend returns an error (e.g., "User already exists"),
    // axios will throw an error. We catch it here and pass the error message up.
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    
    // Throwing the error so it can be caught by the component
    throw new Error(message);
  }
};

// --- LOGIN (New Function) ---
/**
 * Logs in a user by sending their credentials to the backend.
 * @param {object} userData - The user's email and password.
 */
const login = async (userData) => {
  try {
    const response = await axios.post(API_URL + 'login', userData);
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    throw new Error(message);
  }
};
const logout = () => {
  localStorage.removeItem('user');
};

const authService = {
  register,
  login,
  logout,
};

export default authService;
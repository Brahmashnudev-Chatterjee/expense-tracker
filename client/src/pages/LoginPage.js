// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignInAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import authService from '../services/authService';

function LoginPage() {
  // 1. State for form fields
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { email, password } = formData;

  // Initialize hooks
  const navigate = useNavigate();

  // 2. onChange handler to update state
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // 3. onSubmit handler to process login
  const onSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      email,
      password,
    };

    try {
      // Call the login service
      const user = await authService.login(userData);
      toast.success(`Welcome back, ${user.name}!`);
      navigate('/dashboard'); // Redirect on success
    } catch (error) {
      // Display specific error from backend (e.g., "Invalid credentials")
      toast.error(error.message);
    }
  };

  // 4. Bind handlers and state to the form
  return (
    <div className="form-container">
      <section className="heading">
        <h1>
          <FaSignInAlt /> Login
        </h1>
        <p>Please log in to track your expenses</p>
      </section>

      <section className="form">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={email} // Bind to state
              placeholder="Enter your email"
              onChange={onChange} // Update state on change
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              value={password} // Bind to state
              placeholder="Enter your password"
              onChange={onChange} // Update state on change
              required
            />
          </div>
          <div className="form-group">
            <button type="submit" className="btn btn-block">Login</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default LoginPage;
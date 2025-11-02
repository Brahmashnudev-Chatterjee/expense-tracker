import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import the useNavigate hook
import { FaUserPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import authService from '../services/authService';

function RegisterPage() {
  // State management for form fields (no change)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: '',
  });

  const { name, email, password, password2 } = formData;

  // 2. Initialize the navigate function
  const navigate = useNavigate();

  // onChange handler for form inputs (no change)
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // onSubmit handler for the form
  const onSubmit = async (e) => {
    e.preventDefault();

    if (password !== password2) {
      toast.error('Passwords do not match!');
    } else {
      const userData = {
        name,
        email,
        password,
      };

      try {
        // This now calls the REAL API service
        const user = await authService.register(userData);
        
        // Give success feedback
        toast.success(`Welcome, ${user.name}!`);

        // 3. Redirect to the dashboard on success
        navigate('/dashboard');

      } catch (error) {
        // 4. Display the specific error message from the backend
        toast.error(error.message);
      }
    }
  };

  // The JSX form structure remains the same
  return (
    <div className="form-container">
      <section className="heading">
        <h1>
          <FaUserPlus /> Register
        </h1>
        <p>Please create an account</p>
      </section>

      <section className="form">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              placeholder="Enter your name"
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              placeholder="Enter your password"
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              id="password2"
              name="password2"
              value={password2}
              placeholder="Confirm your password"
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <button type="submit" className="btn btn-block">Submit</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default RegisterPage;
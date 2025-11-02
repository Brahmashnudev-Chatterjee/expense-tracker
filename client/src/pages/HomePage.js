// src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="page-content">
      <h1 style={{ fontSize: '4rem' }}>The best money tracker app</h1>
      <p style={{ fontSize: '1.5rem', maxWidth: '600px', margin: '1rem auto' }}>
        Navigate your finances with confidence. Track spending, budgets,
        investments, and net worth.
      </p>
      <Link to="/register" className="btn btn-lg" style={{ marginTop: '1rem' }}>
        Get Started
      </Link>
    </div>
  );
}

export default HomePage;
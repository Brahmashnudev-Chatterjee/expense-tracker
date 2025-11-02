// src/components/common/PublicRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

function PublicRoute({ children }) {
  // Check if the user object exists in localStorage
  const user = JSON.parse(localStorage.getItem('user'));

  // If a user IS logged in, redirect them to the dashboard.
  // Otherwise, render the child component (the public page like Login or Register).
  return user ? <Navigate to="/dashboard" /> : children;
}

export default PublicRoute;
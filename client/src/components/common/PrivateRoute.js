import React from 'react';
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
    // Check if the user object exists in localStorage
    const user = JSON.parse(localStorage.getItem('user'));

    // If user is logged in, render the child components (the protected page)
    // Otherwise, redirect to the login page
    return user ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
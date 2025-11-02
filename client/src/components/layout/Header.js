// src/components/layout/Header.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaDollarSign, FaUser, FaSignOutAlt } from 'react-icons/fa';
import authService from '../../services/authService';

function Header() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const onLogout = () => {
        authService.logout();
        navigate('/'); // Redirect to home page after logout
    };

    // Links to show for a logged-in user
    const authLinks = (
    <ul>
        <li>
            {/* 1. This link now points to /analytics */}
            <Link to="/analytics">
                <FaUser /> {user?.name}
            </Link>
        </li>
        <li>
            <button className="btn" onClick={onLogout}>
                <FaSignOutAlt /> Logout
            </button>
        </li>
    </ul>
    );

    // Links to show for a guest (not logged in)
    const guestLinks = (
    <ul>
        <li>
            <Link to="/login" className="btn btn-secondary">
                Login
            </Link>
        </li>
        <li>
            <Link to="/register" className="btn">
                Register
            </Link>
        </li>
    </ul>
    );

    return (
    <header className="header">
        <div className="logo">
            <Link to={user ? '/dashboard' : '/'}>
                <FaDollarSign /> ExpenseTracker
            </Link>
        </div>
        <nav>{user ? authLinks : guestLinks}</nav>
    </header>
    );
}

export default Header;
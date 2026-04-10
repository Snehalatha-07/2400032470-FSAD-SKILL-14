import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { clearUser } from '../utils/auth';
import '../styles/navbar.css';

function Navbar({ username }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="nav-brand">✦ AuthApp</div>
      <div className="nav-links">
        <Link to="/home" className={isActive('/home')}>Home</Link>
        <Link to="/profile" className={isActive('/profile')}>Profile</Link>
      </div>
      <div className="nav-right">
        <span className="nav-username">@{username}</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;

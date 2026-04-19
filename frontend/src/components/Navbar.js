import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDarkModeToggle = () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  return (
    <header>
      <button className="theme-btn" onClick={handleDarkModeToggle}>
        🌓 Mode
      </button>
      <NavLink to="/" className="logo-text" style={{ textDecoration: 'none' }}>
        BIG BOYS PHOTOGRAPHY
      </NavLink>
      <nav>
        <ul>
          {user ? (
            <>
              <li>
                <span style={{ color: 'white', fontWeight: 600 }}>
                  Hi, {user.name}
                </span>
              </li>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
              <li><NavLink to="/community">Community</NavLink></li>
              <li><NavLink to="/profile">Profile</NavLink></li>
              {user?.role?.toLowerCase() === 'admin' && (
                <li><NavLink to="/admin">Dashboard</NavLink></li>
              )}
              <li>
                <button onClick={handleLogout} style={{
                  background: 'none',
                  border: '1px solid white',
                  color: 'white',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
              <li><NavLink to="/community">Community</NavLink></li>
              <li><NavLink to="/login">Login</NavLink></li>
              <li><NavLink to="/register">Sign Up</NavLink></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;

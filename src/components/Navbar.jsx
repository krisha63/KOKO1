import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './css/Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-logo">MindMatrix</div>

      <ul className="navbar-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/gt">GrowthTracker</Link></li>
        <li><Link to="/feedback">Feedback</Link></li>

        {/* Dropdown for tests */}
        <li className="dropdown" ref={dropdownRef}>
          <span
            className="dropdown-title"
            onClick={() => setOpen(!open)}
            style={{ cursor: 'pointer' }}
          >
            Start Test ▾
          </span>
          {open && (
            <div className="dropdown-menu">
              <Link to="/starttest/mbti" className="dropdown-item blue-text" onClick={() => setOpen(false)}>
                Myers-Briggs Type Indicator
              </Link>
              <Link to="/starttest/bigfive" className="dropdown-item blue-text" onClick={() => setOpen(false)}>
                Big Five Model
              </Link>
            </div>
          )}
        </li>

        {/* Login button */}
        <li>
          <Link to="/login" className="login-btn">Login</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

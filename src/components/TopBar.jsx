import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// import '../styles/App.css';
// import '../css/TopBar.css';

function TopBar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="topbar">
      <div onClick={() => setShowMenu(!showMenu)} className="menu-icon">
        ☰ {/* You can replace this with a real icon */}
      </div>

      {showMenu && (
        <div className="dropdown">
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      )}

      <div className="greeting">Good Morning, Krisha 🌞</div>
    </div>
  );
}

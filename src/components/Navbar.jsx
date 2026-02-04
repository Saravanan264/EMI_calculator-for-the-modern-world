import React from 'react';

const Navbar = ({ onLogout }) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <span className="logo-text">EMI Calc</span>
        </div>
        
        <div className="navbar-center">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search loans..." />
          </div>
        </div>
        
        <div className="navbar-right">
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

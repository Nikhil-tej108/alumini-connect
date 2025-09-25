import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../Common/Button';
import './Header.css';

const Header = ({ currentUser, onLogin, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/directory', label: 'Directory' },
    { path: '/events', label: 'Events' },
    ...(currentUser ? [{ path: '/dashboard', label: 'Dashboard' }] : []),
    { path: '/resources', label: 'Resources' }
  ];

  return (
    <header>
      <div className="header-content">
        <div className="logo" tabIndex="0" role="heading" aria-level="1">
          AlumniConnect
        </div>
        
        <nav>
          <button 
            className="mobile-menu-btn" 
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={isActive(item.path) ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="user-menu">
          {currentUser ? (
            <>
              <div className="user-info">
                <div className="user-avatar" title={currentUser.name}>
                  {currentUser.avatar}
                </div>
              </div>
              <Button variant="secondary" size="small" onClick={onLogout}>
                Sign Out
              </Button>
            </>
          ) : (
            <Button variant="secondary" size="small" onClick={onLogin}>
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
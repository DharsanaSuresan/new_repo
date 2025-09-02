
import React from 'react';
import { HiSun, HiMoon, HiLogout } from 'react-icons/hi';
import { auth } from '../../firebase';

const Navbar = ({ theme, toggleTheme }) => {
  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <nav className="navbar dash-card">
      <div className="navbar-brand">
        <h3><i>⚡ WattCheck</i></h3>
      </div>
      <div className="navbar-menu">
        <div
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="theme-switcher"
        >
          {theme === 'light' ? <HiMoon className='nav-icon' /> : <HiSun className='nav-icon' />}
        </div>
        <div onClick={handleLogout} title="Logout" className="logout-button">
          <HiLogout className='nav-icon' style={{ color: 'var(--pastel-red)'}} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

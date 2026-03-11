import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout, theme, toggleTheme }) => {
  // adjust navbar style based on theme
  const navClass = theme === 'dark' ? 'navbar-dark bg-dark' : 'navbar-light bg-light';
  return (
    <nav className={`navbar navbar-expand-lg ${navClass}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">StockApp</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/stocks">Stocks</Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/portfolio">Portfolio</Link>
              </li>
            )}
            {user && user.role === 'ADMIN' && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">Admin</Link>
              </li>
            )}
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <button className="btn btn-outline-secondary btn-sm" onClick={toggleTheme} title="Toggle theme">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                  <span className="nav-link">{user.username}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link" onClick={onLogout}>Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
/*Navbar.jsx → Optional top navigation for branding or links.

Why? Keeps the header separate from page content, easy to manage globally. */


import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        🎬 Movie <span>Search App</span>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>
    </nav>
  );
}

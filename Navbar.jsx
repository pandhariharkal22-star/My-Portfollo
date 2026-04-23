import React, { useState, useEffect } from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom'
import Chatbot from './Chatbot'

function Navbar({ notifCount, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); // 👁️ Track scroll for shadow

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>

        {/* Logo */}
        <div className="logo">
          <NavLink to="/" onClick={closeMenu}>
            <h2 className="logo-text">PANDHARI PATIL</h2>
          </NavLink>
        </div>

        {/* 🍔 Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Nav Links — NavLink gives automatic "active" class */}
        <ul className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            <li>Home</li>
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            <li>About</li>
          </NavLink>
          <NavLink to="/skills" onClick={closeMenu}>
            <li>Skills</li>
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            <li>Projects</li>
          </NavLink>
          <NavLink to="/contect" onClick={closeMenu}>
            <li>Contact</li>
          </NavLink>
        </ul>

        {/* Right icons */}
        <div className="nav-right">
{/* 
          <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === "dark" ? "☀️" : "🌙"}
          </button> */}

          <div className="notif-icon">
            🔔
            {notifCount > 0 && <span className="badge">{notifCount}</span>}
          </div>

        </div>

      </nav>

      <Chatbot />
    </>
  )
}

export default Navbar

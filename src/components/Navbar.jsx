// components/Navbar.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles/Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          🌶️ Sri Viswa Spicy Foods
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          <i className={`fas fa-bars ${isMenuOpen ? 'active' : ''}`}></i>
        </div>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className={`nav-links ${isActive('/')}`} onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className={`nav-links ${isActive('/about')}`} onClick={closeMenu}>
              About Us
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/menu" className={`nav-links ${isActive('/menu')}`} onClick={closeMenu}>
              Menu
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/testimonials" className={`nav-links ${isActive('/testimonials')}`} onClick={closeMenu}>
              Testimonials
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/booking" className={`nav-links nav-links-btn ${isActive('/booking')}`} onClick={closeMenu}>
              Book Now
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className={`nav-links ${isActive('/contact')}`} onClick={closeMenu}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
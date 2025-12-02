// components/Footer.jsx
import { Link } from 'react-router-dom';
import './styles/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-section">
              <h3>🌶️ Sri Viswa Spicy Foods</h3>
              <p className="tagline">Taste the tradition, feel the fire.</p>
              <p className="description">
                Authentic home-made Andhra Pradesh pickles delivered with love to your doorstep.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/menu">Menu</Link></li>
                <li><Link to="/booking">Booking</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>
                <strong>Email:</strong><br />
                <a href="mailto:SriViswaSpicyfoods@gmail.com">
                  SriViswaSpicyfoods@gmail.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong><br />
                <a href="tel:+918374334425">+91 8374334425</a>
              </p>
              <p>
                <strong>Location:</strong><br />
                Tadepalligudem, Andhra Pradesh
              </p>
            </div>

            {/* Social Media */}
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a 
                  href="https://www.youtube.com/@sriviswaspicyfoods" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="YouTube"
                >
                  📹
                </a>
                <a 
                  href="https://www.instagram.com/sri_viswa_spicy_foods" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Instagram"
                >
                  📷
                </a>
                <a 
                  href="https://wa.me/918374334425" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="WhatsApp"
                >
                  💬
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="footer-divider"></div>
            <p className="copyright">
              &copy; {currentYear} Sri Viswa Spicy Foods. All rights reserved.
            </p>
            <p className="footer-note">
              Proudly serving authentic Andhra Pradesh pickles since 2020 | Pan-India Delivery
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

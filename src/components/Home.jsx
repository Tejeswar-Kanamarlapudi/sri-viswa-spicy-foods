// components/Home.jsx
import { Link } from 'react-router-dom';
import './styles/Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">Taste the Tradition, Feel the Fire</h1>
          <p className="hero-subtitle">Authentic Home-Made Andhra Pickles, Crafted with Love</p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary">
              Explore Menu
            </Link>
            <Link to="/booking" className="btn btn-secondary">
              Book Now
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://cdn-tps.b-cdn.net/wp-content/uploads/2025/01/Traditional-Indian-Pickles.png" 
            alt="Assorted Pickles" 
            className="banner-img"
          />
        </div>
      </section>

      {/* USP Section */}
      <section className="usp-section">
        <div className="container">
          <h2>Why Choose Sri Viswa Spicy Foods?</h2>
          <div className="usp-grid">
            <div className="usp-card">
              <div className="usp-icon">🏠</div>
              <h3>Home-Made Quality</h3>
              <p>Prepared in traditional kitchens using time-tested recipes passed down through generations</p>
            </div>
            <div className="usp-card">
              <div className="usp-icon">🌶️</div>
              <h3>Traditional Methods</h3>
              <p>Authentic Andhra Pradesh cooking techniques that bring out the true flavors of spices</p>
            </div>
            <div className="usp-card">
              <div className="usp-icon">⚙️</div>
              <h3>Full Customization</h3>
              <p>Adjust spice levels, oil content, and sweetness exactly how you prefer it</p>
            </div>
            <div className="usp-card">
              <div className="usp-icon">🚚</div>
              <h3>Pan-India Delivery</h3>
              <p>Fresh pickles delivered to your doorstep across all states in India</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Experience Authentic Taste?</h2>
          <p>Start with our 1/4 kg trial packs at unbeatable prices</p>
          <Link to="/booking" className="btn btn-large">
            Book Your Pickles Today
          </Link>
        </div>
      </section>
    </div>
  );
}
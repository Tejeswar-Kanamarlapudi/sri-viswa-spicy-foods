// components/Contact.jsx - BRAND NEW (Simplified, Clean Structure)
import { Link } from 'react-router-dom';
import './styles/Contact.css';

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Connect With Tradition</h1>
          <p>We're here to help. Reach out to us anytime!</p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="contact-main">
        <div className="contact-grid">
          {/* Left: Location & Hours */}
          <div className="contact-column">
            <div className="contact-card">
              <h3>📍 Our Location</h3>
              <p><strong>Sri Viswa Spicy Foods</strong></p>
              <p>Tadepalligudem</p>
              <p>West Godavari, Andhra Pradesh</p>
              <p>India</p>
              <p className="highlight">Available 9 AM - 6 PM, Monday - Saturday</p>
            </div>

            <div className="contact-card">
              <h3>⏰ Business Hours</h3>
              <p><strong>Monday - Saturday:</strong> 9:00 AM - 6:00 PM</p>
              <p><strong>Sunday:</strong> 10:00 AM - 5:00 PM</p>
              <p className="small-text">(We respond to urgent queries on WhatsApp)</p>
            </div>
          </div>

          {/* Right: Map */}
          <div className="map-section">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '12px' }}
              loading="lazy"
              allowFullScreen=""
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3823.2471738029063!2d81.5932!3d16.8149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37f5e5e5e5e5e5%3A0x5e5e5e5e5e5e5e5e!2sTadepalligudem%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="social-section">
        <h2>Follow Us on Social Media</h2>
        <p>Stay updated with our latest pickles, recipes, and special offers!</p>
        <div className="social-links">
          <a href="https://www.youtube.com/@sriviswaspicyfoods" target="_blank" rel="noopener noreferrer" className="social-link youtube">
            📺 YouTube
          </a>
          <a href="https://www.instagram.com/sri_viswa_spicy_foods" target="_blank" rel="noopener noreferrer" className="social-link instagram">
            📷 Instagram
          </a>
          <a href="https://wa.me/918374334425" target="_blank" rel="noopener noreferrer" className="social-link whatsapp">
            💬 WhatsApp
          </a>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-section">
        <h2>Quick Links</h2>
        <div className="quick-grid">
          <div className="quick-card">
            <h3>📦 Need to Book?</h3>
            <p>Head to our booking page to place your order now!</p>
            {/* <a href="/booking" className="btn">Book Now</a> */}
            <Link to="/booking" className="btn">
              Book Now
            </Link>
          </div>
          <div className="quick-card">
            <h3>🌶️ Browse Menu</h3>
            <p>Check out our full range of pickles and spice powders.</p>
            {/* <a href="/menu" className="btn">View Menu</a> */}
            <Link to="/menu" className="btn">
              View Menu
            </Link>
          </div>
          <div className="quick-card">
            <h3>📖 Our Story</h3>
            <p>Learn about our tradition and commitment to quality.</p>
            {/* <a href="/about" className="btn">Read Story</a> */}
            <Link to="/about" className="btn">
              Read Story
            </Link>
          </div>
          <div className="quick-card">
            <h3>⭐ Reviews</h3>
            <p>See what our happy customers are saying!</p>
            {/* <a href="/testimonials" className="btn">Read Reviews</a> */}
            <Link to="/testimonials" className="btn">
              Read Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-card">
            <h3>Do you ship outside Andhra Pradesh?</h3>
            <p>Yes! We deliver to all states across India. Just provide your complete address during booking.</p>
          </div>
          <div className="faq-card">
            <h3>What payment options do you have?</h3>
            <p>We accept Cash on Delivery (COD) and Bank Transfer. Choose whichever is convenient for you.</p>
          </div>
          <div className="faq-card">
            <h3>How long does delivery take?</h3>
            <p>We ship within 24-48 hours of payment confirmation. Delivery time depends on your location.</p>
          </div>
          <div className="faq-card">
            <h3>Can I customize my order?</h3>
            <p>Absolutely! You can specify spice level, oil content, sweetness, and more. Just mention in the booking form.</p>
          </div>
          <div className="faq-card">
            <h3>Do you take bulk orders?</h3>
            <p>Yes! For events and bulk orders, please call us at 8374334425 for special pricing.</p>
          </div>
          <div className="faq-card">
            <h3>What if I'm not satisfied?</h3>
            <p>We're fully accountable. Contact us immediately if there's any issue. We'll make it right!</p>
          </div>
        </div>
      </section>

      {/* Contact Info Footer */}
      <section className="contact-info-footer">
        <div className="info-box">
          <h3>📧 Email Address</h3>
          <a href="mailto:SriViswaSpicyfoods@gmail.com">SriViswaSpicyfoods@gmail.com</a>
        </div>
        <div className="info-box">
          <h3>📞 Phone (WhatsApp & Call)</h3>
          <a href="tel:+918374334425">+91 8374334425</a>
        </div>
      </section>
    </div>
  );
}
// components/Contact.jsx
import './styles/Contact.css';

export default function Contact() {
  return (
    <div className="contact">
      <section className="contact-hero">
        <h1>Connect With Tradition</h1>
        <p className="contact-subtitle">We're here to help. Reach out to us anytime!</p>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>Our Location</h3>
                <p>
                  Sri Viswa Spicy Foods<br />
                  Tadepalligudem<br />
                  West Godavari, Andhra Pradesh<br />
                  India
                </p>
              </div>

              <div className="info-card">
                <div className="info-icon">📧</div>
                <h3>Email Address</h3>
                <p>
                  <a href="mailto:SriViswaSpicyfoods@gmail.com">
                    SriViswaSpicyfoods@gmail.com
                  </a>
                </p>
              </div>

              <div className="info-card">
                <div className="info-icon">📱</div>
                <h3>WhatsApp & Call</h3>
                <p>
                  <a href="tel:+918374334425">
                    +91 8374334425
                  </a>
                </p>
                <p className="support-note">Available 9 AM - 6 PM, Monday - Saturday</p>
              </div>

              <div className="info-card">
                <div className="info-icon">⏱️</div>
                <h3>Business Hours</h3>
                <p>
                  Monday - Saturday: 9:00 AM - 6:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM<br />
                  <small>(We respond to urgent queries on WhatsApp)</small>
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="contact-map">
              <div className="map-placeholder">
                <iframe
                  title="Sri Viswa Spicy Foods Location"
                  width="100%"
                  height="400"
                  frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.9375!2d81.584!3d17.058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a0d0d0d0d0d1%3A0xd0d0d0d0d0d0d0d0!2sTadepalligudem%2C%20West%20Godavari%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1699999999"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <section className="social-section">
            <h2>Follow Us on Social Media</h2>
            <p>Stay updated with our latest pickles, recipes, and special offers!</p>
            <div className="social-links">
              <a 
                href="https://www.youtube.com/@sriviswaspicyfoods" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-btn youtube"
              >
                <span>📹</span> YouTube
              </a>
              <a 
                href="https://www.instagram.com/sri_viswa_spicy_foods" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-btn instagram"
              >
                <span>📷</span> Instagram
              </a>
              <a 
                href="https://wa.me/918374334425?text=Hi%20Sri%20Viswa%20Spicy%20Foods" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-btn whatsapp"
              >
                <span>💬</span> WhatsApp
              </a>
            </div>
          </section>

          {/* Quick Links */}
          <section className="quick-contact">
            <h2>Quick Links</h2>
            <div className="quick-links-grid">
              <div className="quick-link-card">
                <h3>Need to Book?</h3>
                <p>Head to our booking page to place your order now!</p>
                <a href="/booking" className="btn btn-secondary">Book Now</a>
              </div>
              <div className="quick-link-card">
                <h3>Browse Menu</h3>
                <p>Check out our full range of pickles and spice powders.</p>
                <a href="/menu" className="btn btn-secondary">View Menu</a>
              </div>
              <div className="quick-link-card">
                <h3>Our Story</h3>
                <p>Learn about our tradition and commitment to quality.</p>
                <a href="/about" className="btn btn-secondary">Read Story</a>
              </div>
              <div className="quick-link-card">
                <h3>Customer Testimonials</h3>
                <p>See what our happy customers are saying!</p>
                <a href="/testimonials" className="btn btn-secondary">Read Reviews</a>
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
        </div>
      </section>
    </div>
  );
}

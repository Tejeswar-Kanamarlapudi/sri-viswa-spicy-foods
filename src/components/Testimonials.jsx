// components/Testimonials.jsx - FULL WIDTH VERSION
import { Link } from 'react-router-dom';
import './styles/Testimonials.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Vinay',
      location: 'Hyderabad, Telangana',
      rating: 5,
      // text: 'Best pickles I have ever tasted! The mango pickle is absolutely delicious and authentic. Really reminds me of homemade pickles from my grandmother. Will definitely order again!',
      text: 'As someone from Telangana, I know authentic Andhra pickles. These are spot on! The lime pickle is sour, spicy, and perfect. Very impressed with the quality.',
      image: '👨‍💼'
    },
    {
      id: 2,
      name: 'Karthik',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      text: 'Excellent quality and taste! The non-veg pickles are amazing, especially the fish pickle. Very professional delivery and packaging. Highly recommend Sri Viswa Spicy Foods!',
      image: '👨‍💼'
    },
    {
      id: 3,
      name: 'Divya',
      location: 'Rajahmundry, Andhra Pradesh',
      rating: 5,
      text: 'I ordered the mixed vegetable pickle and spice powder mix. Both are absolutely fantastic! The taste is just perfect, not too spicy but flavorful. Great customer service too!',
      image: '👩‍💼'
    },
    {
      id: 4,
      name: 'Tejeswar',
      location: 'Vijayawada, Andhra Pradesh',
      rating: 5,
      text: 'Best pickles I have ever tasted! The mango pickle is absolutely delicious and authentic. Really reminds me of homemade pickles from my grandmother. Will definitely order again!',
      // text: 'As someone from Telangana, I know authentic Andhra pickles. These are spot on! The lime pickle is sour, spicy, and perfect. Very impressed with the quality.',
      image: '👨‍💼'
    }
  ];

  return (
    <div className="testimonials-page">
      {/* Hero Section */}
      <section className="testimonials-hero">
        <div className="hero-content">
          <h1>💬 Customer Testimonials</h1>
          <p>Real Stories from Our Happy Customers Across India</p>
        </div>
      </section>

      {/* Testimonials Grid Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">{testimonial.image}</div>
                  <div className="testimonial-info">
                    <h3>{testimonial.name}</h3>
                    <p className="location">{testimonial.location}</p>
                  </div>
                </div>

                <div className="testimonial-rating">
                  {'⭐'.repeat(testimonial.rating)}
                </div>

                <p className="testimonial-text">"{testimonial.text}"</p>

                <div className="testimonial-footer">
                  <span className="verified-badge">✓ Verified Purchase</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="testimonials-stats">
        <div className="stats-container">
          <div className="stat-item">
            <h3>{testimonials.length}+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h3>⭐ 5.0</h3>
            <p>Average Rating</p>
          </div>
          <div className="stat-item">
            <h3>🇮🇳 Pan-India</h3>
            <p>Delivery Across States</p>
          </div>
          <div className="stat-item">
            <h3>🎯 100%</h3>
            <p>Satisfaction Guarantee</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="why-container">
          <h2>Why Customers Choose Us</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">🏡</div>
              <h3>Home-Made Quality</h3>
              <p>Authentic pickles made with traditional recipes and premium ingredients</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">✨</div>
              <h3>Premium Taste</h3>
              <p>Carefully crafted flavors that remind customers of grandma's kitchen</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">📦</div>
              <h3>Safe Packaging</h3>
              <p>Secure and hygienic packaging ensuring product reaches you in perfect condition</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Quick delivery across pan-India with tracking and reliable service</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Responsive customer service via WhatsApp, Email, and Phone</p>
            </div>

            <div className="reason-card">
              <div className="reason-icon">💯</div>
              <h3>100% Satisfaction</h3>
              <p>If not satisfied, we make it right. Your happiness is our priority</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="testimonials-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>Are these testimonials authentic?</h3>
            <p>Yes! All testimonials are from verified customers who have purchased and received our products. We maintain 100% transparency.</p>
          </div>

          <div className="faq-item">
            <h3>What is your return policy?</h3>
            <p>If you're not satisfied with any product, contact us within 7 days and we'll help you. Your satisfaction is guaranteed!</p>
          </div>

          <div className="faq-item">
            <h3>How fast do you deliver?</h3>
            <p>We ship within 24-48 hours of order confirmation. Delivery time depends on your location (typically 3-7 days across India).</p>
          </div>

          <div className="faq-item">
            <h3>Can I customize my order?</h3>
            <p>Absolutely! You can specify spice level, oil content, sweetness, and more during booking. We customize for your taste!</p>
          </div>

          <div className="faq-item">
            <h3>Do you offer bulk discounts?</h3>
            <p>Yes! For events, parties, and bulk orders, call us at 8374334425 for special pricing and customized packages.</p>
          </div>

          <div className="faq-item">
            <h3>How do I contact you?</h3>
            <p>WhatsApp: 8374334425 | Email: SriViswaSpicyfoods@gmail.com | Call: 8374334425 (9 AM - 6 PM, Mon-Sat)</p>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="contact-cta">
        <h2>Have Questions? We're Here to Help!</h2>
        <div className="contact-options">
          <a href="https://wa.me/918374334425" className="contact-option whatsapp">
            💬 WhatsApp Us
          </a>
          <a href="mailto:SriViswaSpicyfoods@gmail.com" className="contact-option email">
            📧 Email Us
          </a>
          <a href="tel:+918374334425" className="contact-option phone">
            📞 Call Us
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="testimonials-cta">
        <div className="cta-content">
          <h2>Join Thousands of Satisfied Customers</h2>
          <p>Experience authentic home-made pickles delivered to your doorstep</p>
          <div className="cta-buttons">
            {/* <a href="/booking" className="cta-btn primary">
              Order Now
            </a> */}
            <Link to="/booking" className="cta-btn primary">
              Order Now
            </Link>
            {/* <a href="/menu" className="cta-btn secondary">
              View Menu
            </a> */}
            <Link to="/menu" className="cta-btn secondary">
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
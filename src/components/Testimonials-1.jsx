// components/Testimonials.jsx
import './styles/Testimonials.css';

const testimonialData = [
  {
    name: 'Vinay',
    quote: 'Pickles are very tasty, I always book from these Sri Viswa Spicy Foods.',
    role: 'Regular Customer'
  },
  {
    name: 'Karthik',
    quote: 'They made pickles; it almost feels like our home-made.',
    role: 'Family Customer'
  },
  {
    name: 'Divya',
    quote: 'We can easily customize the pickles while ordering/booking the pickles.',
    role: 'Bulk Buyer'
  },
  {
    name: 'Tejeswar',
    quote: 'After a long time, I\'ve seen a very easy and user-friendly website to book the pickles.',
    role: 'Online Customer'
  }
];

function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <div className="customer-avatar">{testimonial.name.charAt(0)}</div>
        <div className="customer-info">
          <h3>{testimonial.name}</h3>
          <p className="customer-role">{testimonial.role}</p>
        </div>
      </div>
      <p className="testimonial-quote">"{testimonial.quote}"</p>
      <div className="stars">
        {'⭐'.repeat(5)}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="testimonials">
      <section className="testimonials-hero">
        <h1>What Our Customers Say</h1>
        <p className="testimonials-subtitle">Real feedback from real families who trust us</p>
      </section>

      <section className="testimonials-content">
        <div className="container">
          <div className="testimonials-grid">
            {testimonialData.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>

          <section className="trust-section">
            <h2>Why Customers Trust Us</h2>
            <div className="trust-grid">
              <div className="trust-card">
                <div className="trust-icon">✅</div>
                <h3>Authentic Quality</h3>
                <p>100% home-made using traditional methods</p>
              </div>
              <div className="trust-card">
                <div className="trust-icon">🎯</div>
                <h3>Customization</h3>
                <p>Your taste preferences matter to us</p>
              </div>
              <div className="trust-card">
                <div className="trust-icon">💚</div>
                <h3>Customer Care</h3>
                <p>Accountability even after delivery</p>
              </div>
              <div className="trust-card">
                <div className="trust-icon">🚚</div>
                <h3>Quick Delivery</h3>
                <p>Pan-India shipping with care</p>
              </div>
            </div>
          </section>

          <section className="cta-section-testimonials">
            <h2>Join Thousands of Happy Customers</h2>
            <p>Experience the authentic taste of Andhra Pradesh pickles delivered to your doorstep</p>
            <a href="/booking" className="btn btn-primary">Book Your First Order Today</a>
          </section>
        </div>
      </section>
    </div>
  );
}

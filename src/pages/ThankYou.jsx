// pages/ThankYou.jsx
import { useLocation, Link } from 'react-router-dom';
import './ThankYou.css';

export default function ThankYou() {
  const location = useLocation();
  const { customerName = 'Valued Customer', phone = '8374334425' } = location.state || {};

  return (
    <div className="thankyou-page">
      <div className="container">
        <div className="thankyou-card">
          <div className="success-icon">✅</div>

          <h1>Thank You for Your Order!</h1>
          <p className="success-message">
            Your booking has been received successfully, <strong>{customerName}</strong>!
          </p>

          <div className="order-details">
            <h2>What Happens Next?</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-number">1</div>
                <div className="timeline-content">
                  <h3>Confirmation Call (Within 2 Hours)</h3>
                  <p>
                    Our team will contact you on <strong>WhatsApp or Phone ({phone})</strong> to:
                  </p>
                  <ul>
                    <li>Confirm stock availability</li>
                    <li>Finalize delivery schedule</li>
                    <li>Discuss any customization details</li>
                    <li>Share available payment options</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-number">2</div>
                <div className="timeline-content">
                  <h3>Payment Options</h3>
                  <p>Choose your preferred payment method:</p>
                  <ul>
                    <li><strong>Cash on Delivery (COD)</strong> - Pay when you receive the package</li>
                    <li><strong>Bank Transfer</strong> - We'll provide you with our account details</li>
                  </ul>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-number">3</div>
                <div className="timeline-content">
                  <h3>Shipment Dispatch (24-48 Hours)</h3>
                  <p>
                    Once payment is confirmed, we'll carefully pack your pickles and ship them to your address.
                    You'll receive tracking details via WhatsApp.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-number">4</div>
                <div className="timeline-content">
                  <h3>Delivery & Enjoyment</h3>
                  <p>
                    Receive your authentic home-made Andhra Pradesh pickles at your doorstep 
                    and enjoy the taste of tradition!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-info-box">
            <h3>💬 Need Help Before We Call?</h3>
            <p>Feel free to reach out to us immediately:</p>
            <div className="contact-buttons">
              <a 
                href={`https://wa.me/918374334425?text=Hi%20Sri%20Viswa%20Spicy%20Foods%2C%20I%20just%20placed%20an%20order`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                💬 WhatsApp Us
              </a>
              <a 
                href="tel:+918374334425"
                className="btn btn-call"
              >
                📞 Call Us
              </a>
              <a 
                href="mailto:SriViswaSpicyfoods@gmail.com"
                className="btn btn-email"
              >
                📧 Email Us
              </a>
            </div>
          </div>

          <div className="important-notes">
            <h3>📌 Important Notes</h3>
            <ul>
              <li>
                <strong>Check Your Email:</strong> We've sent a copy of your order details to your email address
              </li>
              <li>
                <strong>Save This Confirmation:</strong> Keep the order reference for future inquiries
              </li>
              <li>
                <strong>Customization Reminder:</strong> All your customization preferences have been recorded
              </li>
              <li>
                <strong>Tracking:</strong> You'll receive tracking information via WhatsApp after shipment
              </li>
            </ul>
          </div>

          <div className="cta-buttons">
            <Link to="/menu" className="btn btn-secondary">
              Explore More Items
            </Link>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>

          <div className="footer-message">
            <p>🙏 Thank you for choosing <strong>Sri Viswa Spicy Foods</strong></p>
            <p className="tagline">Taste the tradition, feel the fire!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

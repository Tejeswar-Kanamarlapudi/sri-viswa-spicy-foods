// components/About.jsx
import './styles/About.css';

export default function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <h1>Our Authentic Story</h1>
        <p className="about-subtitle">Carrying Forward the Legacy of Traditional Cooking</p>
      </section>

      <section className="about-content">
        <div className="full-width">
          <div className="about-grid">
            {/* Left Column */}
            <div className="about-text">
              <div className="about-card">
                <h2>Founded with Tradition</h2>
                <p>
                  Sri Viswa Spicy Foods was established by <strong>Viswanath</strong> in Tadepalligudem, 
                  West Godavari, Andhra Pradesh. What started as a passion for preserving traditional 
                  cooking methods has grown into a beloved brand trusted by families across India.
                </p>
              </div>

              <div className="about-card">
                <h2>Our Craft</h2>
                <p>
                  We specialize in fully <strong>home-made pickles</strong> using olden, traditional 
                  methods that have been perfected over generations. Every pickle is made with 
                  <strong>pure, high-quality ingredients</strong> sourced carefully to ensure authenticity 
                  and taste that resonates with our Andhra Pradesh heritage.
                </p>
              </div>

              <div className="about-card">
                <h2>The Promise</h2>
                <p>
                  <strong>Customization is at our heart.</strong> We believe that every family's taste 
                  is unique. That's why we offer complete flexibility—adjust spice levels, sweetness, 
                  oil content, and more to suit your preferences. Your satisfaction is our priority.
                </p>
              </div>

              <div className="about-card">
                <h2>Our Commitment</h2>
                <p>
                  We are <strong>fully accountable and answerable</strong> to our customers, even 
                  after your order is confirmed and delivered. Your feedback drives us to improve. 
                  We stand behind every jar of pickle we produce with pride and responsibility.
                </p>
              </div>

              <div className="about-card">
                <h2>Pan-India Presence</h2>
                <p>
                  While rooted in Tadepalligudem, we are proud to deliver the <strong>taste of tradition 
                  to every state in India.</strong> No matter where you are, we ensure fresh, authentic 
                  pickles reach your doorstep with care and timely delivery.
                </p>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="about-image">
              <img 
                src="https://i0.wp.com/www.pepperdelight.com/wp-content/uploads/2017/04/pepper-delight-kerala-mango-pickle-1.jpg?resize=1296%2C1767" 
                alt="Traditional Pickle Making" 
                className="about-img"
              />
              <div className="about-badge">
                <div className="badge-content">
                  <h3>Est. 2020</h3>
                  <p>Tadepalligudem</p>
                  <p>Andhra Pradesh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">✨</div>
              <h3>Authenticity</h3>
              <p>True to our roots and recipes</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Trust</h3>
              <p>Transparency in every transaction</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Care</h3>
              <p>Made with love for your family</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Quality</h3>
              <p>Only the best ingredients matter</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

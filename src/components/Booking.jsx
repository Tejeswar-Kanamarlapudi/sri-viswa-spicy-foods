// components/Booking.jsx - COMPLETE WITH FULL MENU ITEMS
import { useState } from 'react';
import './styles/Booking.css';

export default function Booking() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    item: '',
    quantity: '',
    specialRequests: '',
    paymentMethod: 'cod'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your order! We will contact you within 2 hours to confirm.');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      item: '',
      quantity: '',
      specialRequests: '',
      paymentMethod: 'cod'
    });
  };

  // Complete menu items with categories
  const pickleItems = [
    // Non-Vegetable Pickles (Non-Veg) - from menuData.nonVeg
    { id: 1, category: 'Non-Vegetable Pickles', name: 'Chicken Bone', price: '₹199', type: 'non-veg' },
    { id: 2, category: 'Non-Vegetable Pickles', name: 'Chicken Boneless', price: '₹249', type: 'non-veg' },
    { id: 3, category: 'Non-Vegetable Pickles', name: 'Gongura Chicken Pickle', price: '₹299', type: 'non-veg' },
    { id: 4, category: 'Non-Vegetable Pickles', name: 'Prawns Pickle', price: '₹329', type: 'non-veg' },
    { id: 5, category: 'Non-Vegetable Pickles', name: 'Gongura Prawns', price: '₹419', type: 'non-veg' },
    { id: 6, category: 'Non-Vegetable Pickles', name: 'Mutton Boneless', price: '₹549', type: 'non-veg' },
    { id: 7, category: 'Non-Vegetable Pickles', name: 'Mutton Bone', price: '₹449', type: 'non-veg' },
    { id: 8, category: 'Non-Vegetable Pickles', name: 'Fish', price: '₹429', type: 'non-veg' },

    // Spice Powders & Pastes (Podi) - from menuData.spicePowders
    { id: 9, category: 'Spice Powders & Pastes', name: 'Dhaniyala Karam Podi', price: '₹199', type: 'podi' },
    { id: 10, category: 'Spice Powders & Pastes', name: 'Kandi Podi', price: '₹219', type: 'podi' },
    { id: 11, category: 'Spice Powders & Pastes', name: 'Karvepaku Podi', price: '₹219', type: 'podi' },
    { id: 12, category: 'Spice Powders & Pastes', name: 'Red Chilly Powder', price: '₹199', type: 'podi' },
    { id: 13, category: 'Spice Powders & Pastes', name: 'Turmeric Powder', price: '₹99', type: 'podi' },

    // Vegetable Pickles (Veg) - from menuData.vegPickles
    { id: 14, category: 'Vegetable Pickles', name: 'Ginger', price: '₹149', type: 'veg' },
    { id: 15, category: 'Vegetable Pickles', name: 'Gongura', price: '₹149', type: 'veg' },
    { id: 16, category: 'Vegetable Pickles', name: 'Tomato', price: '₹149', type: 'veg' },
    { id: 17, category: 'Vegetable Pickles', name: 'Mango (Avakaya)', price: '₹149', type: 'veg' },
    { id: 18, category: 'Vegetable Pickles', name: 'Red Chilli Pickle', price: '₹149', type: 'veg' },
    { id: 19, category: 'Vegetable Pickles', name: 'Vellulli Avakaya', price: '₹149', type: 'veg' },
    { id: 20, category: 'Vegetable Pickles', name: 'Garlic Pickle', price: '₹149', type: 'veg' },
    { id: 21, category: 'Vegetable Pickles', name: 'Mango Thokku Pickle', price: '₹149', type: 'veg' },
    { id: 22, category: 'Vegetable Pickles', name: 'Amla (Usiri) Pickle', price: '₹149', type: 'veg' },
    { id: 23, category: 'Vegetable Pickles', name: 'Drumstick', price: '₹149', type: 'veg' },
    { id: 24, category: 'Vegetable Pickles', name: 'Cauliflower', price: '₹149', type: 'veg' },
    { id: 25, category: 'Vegetable Pickles', name: 'Bellam Magaya', price: '₹149', type: 'veg' },
    { id: 26, category: 'Vegetable Pickles', name: 'Nimmakaya (Lemon)', price: '₹149', type: 'veg' },
];

  // Group items by category
  const groupedItems = {
    veg: pickleItems.filter(item => item.type === 'veg'),
    'non-veg': pickleItems.filter(item => item.type === 'non-veg'),
    podi: pickleItems.filter(item => item.type === 'podi')
  };

  return (
    <div className="booking-page">
      {/* Hero Section */}
      <section className="booking-hero">
        <div className="hero-content">
          <h1>Book Your Home-Made Taste</h1>
          <p>Simple Steps to Order: No Account Required!</p>
        </div>
      </section>

      {/* Main Booking Section */}
      <section className="booking-main">
        <div className="booking-container">
          {/* Left: Process Steps */}
          <div className="booking-steps">
            <h2>📋 What Happens Next?</h2>
            
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Confirmation</h3>
                <p>Our team will call you within 2 hours to confirm stock availability and finalize delivery schedule</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Payment</h3>
                <p>Choose your preferred payment option: Cash on Delivery (COD) or Bank Transfer</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Delivery</h3>
                <p>We'll ship your pickles within 24-48 hours of payment confirmation</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Enjoy!</h3>
                <p>Receive your authentic home-made pickles and enjoy the taste of tradition!</p>
              </div>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="booking-form-section">
            <h2>📦 Booking Form</h2>
            
            <form className="booking-form" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">WhatsApp Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  pattern="[0-9]{10}"
                  required
                />
              </div>

              {/* Address */}
              <div className="form-group">
                <label htmlFor="address">Complete Delivery Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Street, City, State, Pincode"
                  rows="3"
                  required
                ></textarea>
              </div>

              {/* Select Pickle Item - COMPLETE LIST WITH CATEGORIES */}
              <div className="form-group">
                <label htmlFor="item">Select Pickle/Podi Item *</label>
                <select
                  id="item"
                  name="item"
                  value={formData.item}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose an item --</option>
                  
                  {/* Vegetable Pickles */}
                  <optgroup label="🥒 Vegetable Pickles (Veg)">
                    {groupedItems.veg.map(item => (
                      <option key={item.id} value={item.name}>
                        {item.name} ({item.price})
                      </option>
                    ))}
                  </optgroup>

                  {/* Non-Vegetable Pickles */}
                  <optgroup label="🍗 Non-Vegetable Pickles (Non-Veg)">
                    {groupedItems['non-veg'].map(item => (
                      <option key={item.id} value={item.name}>
                        {item.name} ({item.price})
                      </option>
                    ))}
                  </optgroup>

                  {/* Spice Powders & Pastes */}
                  <optgroup label="🌶️ Spice Powders & Pastes (Podi)">
                    {groupedItems.podi.map(item => (
                      <option key={item.id} value={item.name}>
                        {item.name} ({item.price})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Quantity */}
              <div className="form-group">
                <label htmlFor="quantity">Quantity (in Kg) *</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="0.5"
                  step="0.5"
                  required
                />
              </div>

              {/* Special Requests */}
              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests (Spice Level, Oil Content, etc.)</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Any customizations? Let us know!"
                  rows="2"
                ></textarea>
              </div>

              {/* Payment Method */}
              <div className="form-group">
                <label htmlFor="paymentMethod">Preferred Payment Method *</label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="cod">Cash on Delivery (COD)</option>
                  <option value="transfer">Bank Transfer</option>
                </select>
              </div>

              {/* Submit Button */}
              <button type="submit" className="submit-btn">
                Submit Booking Request
              </button>

              <p className="form-note">
                We will call you within 2 hours to confirm your order and finalize the delivery date.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Items List Display - Visual Reference */}
      <section className="items-reference">
        <h2>📋 Complete Menu & Price List</h2>
        
        {/* Vegetable Pickles */}
        <div className="items-category">
          <h3>🥒 Vegetable Pickles (Veg)</h3>
          <div className="items-grid">
            {groupedItems.veg.map(item => (
              <div key={item.id} className="item-card">
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Non-Vegetable Pickles */}
        <div className="items-category">
          <h3>🍗 Non-Vegetable Pickles (Non-Veg)</h3>
          <div className="items-grid">
            {groupedItems['non-veg'].map(item => (
              <div key={item.id} className="item-card">
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spice Powders & Pastes */}
        <div className="items-category">
          <h3>🌶️ Spice Powders & Pastes (Podi)</h3>
          <div className="items-grid">
            {groupedItems.podi.map(item => (
              <div key={item.id} className="item-card">
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="booking-faq">
        <h2>❓ Booking FAQs</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>What's the minimum order quantity?</h3>
            <p>You can order as little as 0.5 kg of any pickle or spice powder.</p>
          </div>
          <div className="faq-item">
            <h3>Do you deliver pan-India?</h3>
            <p>Yes! We deliver to all states across India. Just provide your complete address.</p>
          </div>
          <div className="faq-item">
            <h3>How long does delivery take?</h3>
            <p>We ship within 24-48 hours of payment confirmation. Delivery depends on your location.</p>
          </div>
          <div className="faq-item">
            <h3>Can I customize my order?</h3>
            <p>Absolutely! Specify spice level, oil content, sweetness, and more in the special requests.</p>
          </div>
          <div className="faq-item">
            <h3>What payment options do you accept?</h3>
            <p>We accept Cash on Delivery (COD) and Bank Transfer for your convenience.</p>
          </div>
          <div className="faq-item">
            <h3>Is there a discount for bulk orders?</h3>
            <p>Yes! Call us at 8374334425 for special pricing on bulk orders and events.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="booking-contact">
        <h2>📞 Need Help?</h2>
        <div className="contact-options">
          <div className="contact-option">
            <h3>💬 WhatsApp</h3>
            <a href="https://wa.me/918374334425" target="_blank" rel="noopener noreferrer">
              +91 8374334425
            </a>
          </div>
          <div className="contact-option">
            <h3>📧 Email</h3>
            <a href="mailto:SriViswaSpicyfoods@gmail.com">
              SriViswaSpicyfoods@gmail.com
            </a>
          </div>
          <div className="contact-option">
            <h3>🕐 Call</h3>
            <a href="tel:+918374334425">
              +91 8374334425
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
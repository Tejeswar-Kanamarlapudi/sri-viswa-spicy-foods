// components/Booking.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/Booking.css';

const pickleOptions = {
  nonVeg: ['Chicken Bone', 'Chicken Boneless', 'Gongura Chicken', 'Prawns', 'Gongura Prawns', 'Mutton Boneless', 'Mutton Bone', 'Fish'],
  spicePowders: ['Dhaniyala Karam Podi', 'Kandi Podi', 'Karvepaku Podi', 'Red Chilly Powder', 'Turmeric Powder'],
  vegPickles: ['Ginger', 'Gongura', 'Tomato', 'Mango (Avakaya)', 'Red Chilli', 'Garlic', 'Mango Thokku', 'Amla (Usiri)', 'Drumstick', 'Cauliflower', 'Nimmakaya (Lemon)']
};

export default function Booking() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsappPhone: '',
    deliveryAddress: '',
    pickleItems: '',
    quantity: '1',
    customizationNotes: '',
    agreedToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.whatsappPhone.trim()) {
      newErrors.whatsappPhone = 'WhatsApp number is required';
    } else if (!/^\d{10}$/.test(formData.whatsappPhone.replace(/\D/g, ''))) {
      newErrors.whatsappPhone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.deliveryAddress.trim()) {
      newErrors.deliveryAddress = 'Delivery address is required';
    }

    if (!formData.pickleItems) {
      newErrors.pickleItems = 'Please select at least one pickle item';
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = 'Please agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission
      const emailContent = `
        New Booking Order Received!
        
        Customer Details:
        Name: ${formData.fullName}
        Email: ${formData.email}
        Phone: ${formData.whatsappPhone}
        
        Delivery Address: ${formData.deliveryAddress}
        
        Items Ordered: ${formData.pickleItems}
        Quantity: ${formData.quantity} pack(s)
        
        Customization Notes: ${formData.customizationNotes || 'None'}
      `;

      console.log('Form submitted:', emailContent);

      // Redirect to thank you page
      setTimeout(() => {
        setIsSubmitting(false);
        navigate('/thankyou', { state: { customerName: formData.fullName, phone: formData.whatsappPhone } });
      }, 1000);
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      alert('There was an error submitting your order. Please try again.');
    }
  };

  return (
    <div className="booking">
      <section className="booking-hero">
        <h1>Book Your Home-Made Taste</h1>
        <p className="booking-subtitle">Simple Steps to Order: No Account Required!</p>
      </section>

      <section className="booking-content">
        <div className="container">
          <div className="booking-wrapper">
            {/* Steps Guide */}
            <div className="steps-guide">
              <h3>How It Works</h3>
              <div className="steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <p><strong>Select</strong> your pickles from our menu</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p><strong>Fill</strong> your contact details below</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p><strong>Customize</strong> your pickle preferences</p>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <p><strong>Submit</strong> your order</p>
                </div>
                <div className="step">
                  <span className="step-number">5</span>
                  <p><strong>Receive confirmation</strong> call within 2 hours</p>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <form className="booking-form" onSubmit={handleSubmit}>
              <h2>Booking Form</h2>

              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={errors.fullName ? 'input-error' : ''}
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="whatsappPhone">WhatsApp Phone Number *</label>
                <input
                  type="tel"
                  id="whatsappPhone"
                  name="whatsappPhone"
                  value={formData.whatsappPhone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className={errors.whatsappPhone ? 'input-error' : ''}
                />
                {errors.whatsappPhone && <span className="error-message">{errors.whatsappPhone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="deliveryAddress">Complete Delivery Address *</label>
                <textarea
                  id="deliveryAddress"
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  placeholder="Street, City, State, Pincode"
                  rows="3"
                  className={errors.deliveryAddress ? 'input-error' : ''}
                ></textarea>
                {errors.deliveryAddress && <span className="error-message">{errors.deliveryAddress}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="pickleItems">Select Pickle/Podi Item *</label>
                <select
                  id="pickleItems"
                  name="pickleItems"
                  value={formData.pickleItems}
                  onChange={handleChange}
                  className={errors.pickleItems ? 'input-error' : ''}
                >
                  <option value="">-- Choose an item --</option>
                  <optgroup label="Non-Veg Pickles">
                    {pickleOptions.nonVeg.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Spice Powders (Karam Podi)">
                    {pickleOptions.spicePowders.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Vegetarian Pickles">
                    {pickleOptions.vegPickles.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </optgroup>
                </select>
                {errors.pickleItems && <span className="error-message">{errors.pickleItems}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity (packs of 1/4 kg) *</label>
                <select
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                >
                  <option value="1">1 pack</option>
                  <option value="2">2 packs</option>
                  <option value="3">3 packs</option>
                  <option value="4">4 packs</option>
                  <option value="5">5+ packs</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="customizationNotes">Customization Notes (Optional)</label>
                <textarea
                  id="customizationNotes"
                  name="customizationNotes"
                  value={formData.customizationNotes}
                  onChange={handleChange}
                  placeholder="E.g., Less spice, more oil, extra sweetness, etc."
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="agreedToTerms"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleChange}
                  className={errors.agreedToTerms ? 'input-error' : ''}
                />
                <label htmlFor="agreedToTerms">
                  I agree to the terms and confirm my order details are correct *
                </label>
                {errors.agreedToTerms && <span className="error-message">{errors.agreedToTerms}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Book Order Now'}
              </button>
            </form>
          </div>

          {/* Info Section */}
          <div className="booking-info">
            <h3>📞 What Happens Next?</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Step 1: Confirmation</strong>
                <p>Our team will call you within 2 hours to confirm stock availability and finalize delivery schedule</p>
              </div>
              <div className="info-item">
                <strong>Step 2: Payment</strong>
                <p>Choose your preferred payment option: Cash on Delivery (COD) or Bank Transfer</p>
              </div>
              <div className="info-item">
                <strong>Step 3: Delivery</strong>
                <p>We'll ship your pickles within 24-48 hours of payment confirmation</p>
              </div>
              <div className="info-item">
                <strong>Step 4: Enjoy!</strong>
                <p>Receive your authentic home-made pickles and enjoy the taste of tradition!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

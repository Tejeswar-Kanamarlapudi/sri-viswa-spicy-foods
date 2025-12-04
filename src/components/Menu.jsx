// components/Menu.jsx
import './styles/Menu.css';

const menuData = {
  nonVeg: [
    { name: 'Chicken Bone', actual: 199, original: 249 },
    { name: 'Chicken Boneless', actual: 249, original: 299 },
    { name: 'Gongura Chicken Pickle', actual: 299, original: 349 },
    { name: 'Prawns Pickle', actual: 329, original: 379 },
    { name: 'Gongura Prawns', actual: 419, original: 469 },
    { name: 'Mutton Boneless', actual: 549, original: 599 },
    { name: 'Mutton Bone', actual: 449, original: 499 },
    { name: 'Fish', actual: 429, original: 479 },
  ],
  spicePowders: [
    { name: 'Dhaniyala Karam Podi', actual: 199, original: 249 },
    { name: 'Kandi Podi', actual: 219, original: 269 },
    { name: 'Karvepaku Podi', actual: 219, original: 269 },
    { name: 'Red Chilly Powder', actual: 199, original: 249 },
    { name: 'Turmeric Powder', actual: 99, original: 149 },
  ],
  vegPickles: [
    { name: 'Ginger', actual: 149, original: 199 },
    { name: 'Gongura', actual: 149, original: 199 },
    { name: 'Tomato', actual: 149, original: 199 },
    { name: 'Mango (Avakaya)', actual: 149, original: 199 },
    { name: 'Red Chilli Pickle', actual: 149, original: 199 },
    { name: 'Vellulli Avakaya', actual: 149, original: 199 },
    { name: 'Garlic Pickle', actual: 149, original: 199 },
    { name: 'Mango Thokku Pickle', actual: 149, original: 199 },
    { name: 'Amla (Usiri) Pickle', actual: 149, original: 199 },
    { name: 'Drumstick', actual: 149, original: 199 },
    { name: 'Cauliflower', actual: 149, original: 199 },
    { name: 'Bellam Magaya', actual: 149, original: 199 },
    { name: 'Nimmakaya (Lemon)', actual: 149, original: 199 },
  ],
};

function MenuItem({ item }) {
  return (
    <tr className="menu-item">
      <td className="item-name">{item.name}</td>
      <td className="item-price-actual">₹{item.actual}/-</td>
      <td className="item-price-original"><strike>₹{item.original}/-</strike></td>
    </tr>
  );
}

function MenuCategory({ title, items }) {
  return (
    <div className="menu-category">
      <h2 className="category-title">{title}</h2>
      <table className="menu-table">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Actual Price (1/4 kg)</th>
            <th>Original Price</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <MenuItem key={idx} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Menu() {
  return (
    <div className="menu">
      <section className="menu-hero">
        <h1>Traditional Tastes & Prices</h1>
        <p className="menu-subtitle">All items are available in 1/4 kg (250 grams) portions</p>
      </section>

      <section className="menu-content">
        <div className="full-width">
          {/* Non-Veg Pickles */}
          <MenuCategory title="🍗 Non-Vegetarian Pickles" items={menuData.nonVeg} />

          {/* Spice Powders */}
          <MenuCategory title="🌶️ Spice Powders (Karam Podi)" items={menuData.spicePowders} />

          {/* Veg Pickles */}
          <MenuCategory title="🥒 Vegetarian Pickles" items={menuData.vegPickles} />

          {/* Info Section */}
          <section className="menu-info">
            <div className="info-card">
              <h3>📝 About Our Pricing</h3>
              <p>
                Every item shows both the <strong>actual selling price</strong> and the <strong>original price</strong>. 
                This gives you complete transparency about the value you're getting. All prices are for 1/4 kg (250 grams) 
                portions to make them affordable for families.
              </p>
            </div>

            <div className="info-card">
              <h3>⚙️ Customization Available</h3>
              <p>
                Don't see your exact preference? No problem! You can customize:
                <ul>
                  <li>Spice Level (Mild, Medium, Hot, Very Hot)</li>
                  <li>Oil Content (Less, Normal, Extra)</li>
                  <li>Sweetness Level</li>
                  <li>Special Ingredient Requests</li>
                </ul>
                Just mention your preferences in the booking form!
              </p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

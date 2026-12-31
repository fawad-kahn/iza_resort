
import React from 'react';

import m1 from '../assets/Images/m1.jpg';
import m2 from '../assets/Images/m2.jpg';
import m3 from '../assets/Images/m3.jpg';
import m4 from '../assets/Images/m4.jpg';
import m5 from '../assets/Images/m5.jpg';
import m6 from '../assets/Images/m6.jpg';

const menuItems = [
  {
    image: m1,
    alt: 'Special Burger',
    name: 'Special Burger',
    description:
      'Delicious juicy burger with fresh vegetables, cheese and our special sauce.',
    rating: '4.9',
    price: 'Rs. 650',
  },
  {
    image: m2,
    alt: 'Pizza',
    name: 'Special Pizza',
    description:
      'Freshly baked pizza topped with cheese, vegetables and delicious seasonings.',
    rating: '4.8',
    price: 'Rs. 1,200',
  },
  {
    image: m3,
    alt: 'Chicken Biryani',
    name: 'Chicken Biryani',
    description:
      'Aromatic basmati rice cooked with spicy chicken and traditional ingredients.',
    rating: '4.9',
    price: 'Rs. 350',
  },
  {
    image: m4,
    alt: 'Pasta',
    name: 'Creamy Pasta',
    description:
      'Creamy white sauce pasta with fresh herbs, cheese and rich flavors.',
    rating: '4.7',
    price: 'Rs. 550',
  },
  {
    image: m5,
    alt: 'Grilled Chicken',
    name: 'Grilled Chicken',
    description:
      'Tender grilled chicken served with special spices and delicious side dishes.',
    rating: '4.8',
    price: 'Rs. 850',
  },
  {
    image: m6,
    alt: 'Fresh Juice',
    name: 'Fresh Juice',
    description:
      'Refreshing fresh fruit juice prepared with natural fruits and no added flavor.',
    rating: '4.6',
    price: 'Rs. 250',
  },
];

const SpecialMenu = () => {
  const handleOrder = (item) => {
    alert(`You selected ${item.name}. Please contact us to place your order.`);
  };

  return (
    <section className="special-menu" id="projects">
      <h1 className="section-title">Our Special Menu</h1>

      <div className="menu">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            <img src={item.image} alt={item.alt} />

            <div className="m-text">
              <h2>{item.name}</h2>

              <p className="description">
                {item.description}
              </p>

              <div className="rating">
                ★★★★★ <span>({item.rating})</span>
              </div>

              <div className="price-row">
                <span className="pt">{item.price}</span>

                <button
                  type="button"
                  className="pb"
                  onClick={() => handleOrder(item)}
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialMenu;

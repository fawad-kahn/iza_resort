
import React from "react";

const discountOffers = [
  {
    tag: "LIMITED OFFER",
    discount: "20% OFF",
    title: "Family Special",
    description:
      "Enjoy delicious meals with your family and get an amazing 20% discount.",
  },
  {
    tag: "BEST DEAL",
    discount: "30% OFF",
    title: "Weekend Special",
    description:
      "Make your weekends special with our exclusive 30% discount offer.",
    featured: true,
  },
  {
    tag: "SPECIAL DEAL",
    discount: "15% OFF",
    title: "Couple Package",
    description:
      "Enjoy a wonderful dining experience with your loved one and save more.",
  },
];

const Discounts = () => {
  const handleOrder = (offer) => {
    alert(`You selected the ${offer.title} offer!`);
  };

  return (
    <section className="discount-section" id="discounts">
      <h1 className="section-title">Special Discounts</h1>

      <p className="discount-subtitle">
        Enjoy amazing deals and exclusive offers at IZA Resorts!
      </p>

      <div className="discount-container">
        {discountOffers.map((offer, index) => (
          <div
            className={`discount-card ${
              offer.featured ? "featured" : ""
            }`}
            key={index}
          >
            <span className="offer-tag">{offer.tag}</span>

            <h2>{offer.discount}</h2>

            <h3>{offer.title}</h3>

            <p>{offer.description}</p>

            <button
              type="button"
              onClick={() => handleOrder(offer)}
            >
              Order Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Discounts;

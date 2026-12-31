
import React from "react";

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    category: "COMFORT & RELAXATION",
    price: "Rs. 8,000",
    period: "/ Night",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    description: "Enjoy a peaceful and comfortable stay with elegant interiors and modern facilities.",
    features: ["King Size Bed", "Free Wi-Fi", "Air Conditioning"],
    popular: false,
  },
  {
    id: 2,
    name: "Luxury Suite",
    category: "PREMIUM EXPERIENCE",
    price: "Rs. 15,000",
    period: "/ Night",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    description: "Experience luxury with spacious interiors, beautiful views, and premium comfort.",
    features: ["Private Balcony", "Luxury Bathroom", "Room Service"],
    popular: true,
  },
  {
    id: 3,
    name: "Family Package",
    category: "PERFECT FOR FAMILIES",
    price: "Rs. 22,000",
    period: "/ Package",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "Create unforgettable memories with your loved ones in our spacious family accommodation.",
    features: ["Family Accommodation", "Breakfast Included", "Free Parking"],
    popular: false,
  },
];

const RoomsPackages = () => {
  return (
    <section className="rooms-section" id="rooms">
      <div className="rooms-container">

        <div className="rooms-heading">
          <span className="rooms-subtitle">DISCOVER YOUR PERFECT STAY</span>
          <h2>Rooms & <span>Packages</span></h2>
          <p>
            Find the perfect place to relax, recharge, and enjoy
            unforgettable moments at IZA Resorts.
          </p>
        </div>

        <div className="rooms-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>

              <div className="room-image">
                <img src={room.image} alt={room.name} />

                {room.popular && (
                  <span className="room-badge">MOST POPULAR</span>
                )}

                <span className="room-price">
                  {room.price}
                  <small> {room.period}</small>
                </span>
              </div>

              <div className="room-info">
                <span className="room-category">{room.category}</span>

                <h3>{room.name}</h3>

                <p>{room.description}</p>

                <div className="room-features">
                  {room.features.map((feature, index) => (
                    <span key={index}>
                      <i>✓</i> {feature}
                    </span>
                  ))}
                </div>

                <a href="#contact" className="room-book-btn">
                  Book Now <span>→</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        <div className="rooms-footer">
          <p>Looking for something special?</p>
          <a href="#contact">Contact Us for Custom Packages →</a>
        </div>

      </div>
    </section>
  );
};

export default RoomsPackages;

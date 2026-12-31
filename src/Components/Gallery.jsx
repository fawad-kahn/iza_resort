
import React, { useState } from "react";

const galleryImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",
    title: "Luxury Resort",
    category: "RESORT",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
    title: "Elegant Rooms",
    category: "ROOMS",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",
    title: "Swimming Pool",
    category: "FACILITIES",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000",
    title: "Fine Dining",
    category: "DINING",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    title: "Beautiful Interiors",
    category: "INTERIORS",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
    title: "Dining Experience",
    category: "DINING",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=1000",
    title: "Relaxing Stay",
    category: "ROOMS",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000",
    title: "Luxury Living",
    category: "INTERIORS",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">

        <div className="gallery-heading">
          <span>EXPLORE OUR WORLD</span>
          <h2>Our Beautiful <span>Gallery</span></h2>
          <p>
            Take a glimpse into the beauty, comfort, and unforgettable
            experiences waiting for you at IZA Resorts.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <div
              className="gallery-item"
              key={item.id}
              onClick={() => setSelectedImage(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedImage(item);
              }}
              aria-label={`View ${item.title}`}
            >
              <img src={item.image} alt={item.title} />

              <div className="gallery-overlay">
                <span className="gallery-category">{item.category}</span>
                <h3>{item.title}</h3>
                <span className="gallery-zoom">↗</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-bottom">
          <p>Experience the beauty of IZA Resorts in person.</p>
          <a href="#contact">Plan Your Visit <span>→</span></a>
        </div>
      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            &times;
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedImage.image} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;

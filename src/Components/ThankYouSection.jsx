import React from 'react'

const ThankYouSection = () => {
  return (
    <>
    <section className="thankyou-section">
      <div className="thankyou-overlay"></div>

      <div className="thankyou-content">
        <span className="thankyou-tag">WELCOME TO IZA RESORTS</span>

        <h1>
          Thanks for <span>Reaching Us!</span>
        </h1>

        <p>
          We're delighted to have you here. Your journey towards
          relaxation, comfort, and unforgettable experiences starts
          with us. Let us make your stay truly special.
        </p>

        <div className="thankyou-buttons">
          <a href="#services" className="thankyou-btn">
            Explore Our Services <span>→</span>
          </a>

          <a href="#contact" className="thankyou-link">
            Get in Touch
          </a>
        </div>

        <div className="thankyou-bottom">
          <span>✦ Luxury</span>
          <span>✦ Comfort</span>
          <span>✦ Unforgettable Moments</span>
        </div>
      </div>
    </section>
    </>
  )
}

export default ThankYouSection

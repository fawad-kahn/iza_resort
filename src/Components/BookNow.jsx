
import React, { useState } from "react";

const BookNow = () => {
  const today = new Date().toLocaleDateString("en-CA");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    room: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    requests: "",
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setBookingSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.checkOut <= formData.checkIn) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    console.log("Booking Request:", formData);
    setBookingSuccess(true);
  };

  return (
    <section className="book-section" id="book-now">
      <div className="book-container">

        <div className="book-heading">
          <span>YOUR JOURNEY STARTS HERE</span>
          <h2>Book Your <span>Perfect Stay</span></h2>
          <p>
            Plan your escape, choose your favorite room, and let
            IZA Resorts make your experience unforgettable.
          </p>
        </div>

        <div className="book-wrapper">

          {/* LEFT INFORMATION */}
          <div className="book-info">
            <div className="book-info-overlay"></div>

            <div className="book-info-content">
              <span className="book-info-tag">EXPERIENCE LUXURY</span>

              <h3>
                Escape the Ordinary.
                <span> Stay Extraordinary.</span>
              </h3>

              <p>
                Relax, recharge, and enjoy exceptional hospitality.
                Your perfect getaway is just a reservation away.
              </p>

              <div className="book-benefits">
                <div>
                  <span>✦</span>
                  Comfortable Accommodation
                </div>
                <div>
                  <span>✦</span>
                  Premium Hospitality
                </div>
                <div>
                  <span>✦</span>
                  Memorable Experiences
                </div>
                <div>
                  <span>✦</span>
                  Personalized Services
                </div>
              </div>

              <div className="book-contact">
                <span>NEED HELP WITH YOUR BOOKING?</span>
                <h4>Contact IZA Resorts</h4>
                <a href="#contact">Get in Touch →</a>
              </div>
            </div>
          </div>

          {/* RIGHT BOOKING FORM */}
          <div className="book-form-card">
            <div className="book-form-heading">
              <span className="book-form-icon">✦</span>
              <h3>Reservation Details</h3>
              <p>Fill in your details to request a reservation.</p>
            </div>

            {bookingSuccess ? (
              <div className="booking-success">
                <div className="success-icon">✓</div>
                <h3>Request Submitted!</h3>
                <p>
                  Thank you, {formData.name}! Your booking request
                  has been received in this demo.
                  Please contact the resort to confirm your reservation.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingSuccess(false)}
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="book-input-group">
                  <label htmlFor="book-name">Full Name</label>
                  <input
                    id="book-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="book-form-row">
                  <div className="book-input-group">
                    <label htmlFor="book-email">Email Address</label>
                    <input
                      id="book-email"
                      type="email"
                      name="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="book-input-group">
                    <label htmlFor="book-phone">Phone Number</label>
                    <input
                      id="book-phone"
                      type="tel"
                      name="phone"
                      placeholder="Your phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="book-input-group">
                  <label htmlFor="book-room">Select Room / Package</label>
                  <select
                    id="book-room"
                    name="room"
                    value={formData.room}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose your accommodation</option>
                    <option value="Deluxe Room">Deluxe Room</option>
                    <option value="Luxury Suite">Luxury Suite</option>
                    <option value="Family Package">Family Package</option>
                  </select>
                </div>

                <div className="book-form-row">
                  <div className="book-input-group">
                    <label htmlFor="book-checkin">Check-in</label>
                    <input
                      id="book-checkin"
                      type="date"
                      name="checkIn"
                      min={today}
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="book-input-group">
                    <label htmlFor="book-checkout">Check-out</label>
                    <input
                      id="book-checkout"
                      type="date"
                      name="checkOut"
                      min={formData.checkIn || today}
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="book-input-group">
                  <label htmlFor="book-guests">Number of Guests</label>
                  <select
                    id="book-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6+">6+ Guests</option>
                  </select>
                </div>

                <div className="book-input-group">
                  <label htmlFor="book-requests">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="book-requests"
                    name="requests"
                    placeholder="Any special requirements?"
                    rows="3"
                    value={formData.requests}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="book-submit-btn">
                  Request Booking <span>→</span>
                </button>

                <p className="book-form-note">
                  🔒 Your information will be handled securely.
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookNow;

import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const name = localStorage.getItem("travelerName") || "Traveler";

  return (
    <div className="page home-page fade-in">
      <header className="hero-section">
        <h1 className="title">Hey {name}, Ready for Your Next Adventure?</h1>
        <p className="subtitle">
          Explore stunning destinations, plan perfect trips, and book effortlessly.
        </p>

        <div className="hero-buttons">
          <Link to="/places" className="btn large">🌍 Explore Places</Link>
        </div>
      </header>

      <section className="features">
        <h2 className="section-title">Why Choose TravelX?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>✅ Easy Booking</h3>
            <p>Simple and quick booking process with instant confirmation.</p>
          </div>

          <div className="feature-card">
            <h3>🏞 Curated Places</h3>
            <p>Handpicked destinations with detailed travel info & pricing.</p>
          </div>

          <div className="feature-card">
            <h3>📍 Personalized</h3>
            <p>We remember your name & details to make your trip smoother.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

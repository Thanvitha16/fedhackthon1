import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import places from "../data/places.js";

export default function BookPlace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = places.find((p) => p.id === Number(id));

  const [name, setName] = useState(localStorage.getItem("travelerName") || "");
  const [persons, setPersons] = useState(1);
  const [phone, setPhone] = useState(localStorage.getItem("travelerPhone") || "");
  const [error, setError] = useState("");

  const totalCost = place ? persons * place.cost : 0;

  useEffect(() => {
    localStorage.setItem("travelerName", name);
    localStorage.setItem("travelerPhone", phone);
  }, [name, phone]);

  if (!place) {
    return (
      <div className="page">
        <h2>Place not found</h2>
        <p><Link to="/places">Back to places</Link></p>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (phone.length !== 10 || !/^[0-9]+$/.test(phone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    const booking = {
      placeId: place.id,
      placeName: place.name,
      name,
      persons,
      phone,
      total: totalCost,
      timestamp: Date.now(),
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    // Success toast
    alert(`✅ Booking Confirmed!
Name: ${booking.name}
Place: ${booking.placeName}
Total: ₹${booking.total}`);

    navigate("/bookings"); // redirect to bookings page
  };

  return (
    <div className="page fade-in">
      <h2>Booking: {place.name}</h2>

      <div className="card booking-card">
        <img src={place.img} alt={place.name} className="card-img" />

        <div className="info-box">
          <p className="muted">{place.description}</p>
          <p><strong>Cost per person:</strong> ₹{place.cost}</p>
          <p><strong>Total Cost:</strong> ₹{totalCost.toLocaleString()}</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <label className="label">Your Name</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />

          <label className="label">No. of Persons</label>
          <input className="input"
            type="number"
            min="1"
            value={persons}
            onChange={(e) => setPersons(Number(e.target.value))}
            required
          />

          <label className="label">Contact Number</label>
          <input className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength="10"
            required
          />

          {error && <p className="error">{error}</p>}

          <div className="btn-row">
            <button className="btn" type="submit">✅ Confirm Booking</button>
            <Link to="/places" className="btn ghost">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

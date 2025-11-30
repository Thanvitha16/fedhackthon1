import React from "react";
import { Link } from "react-router-dom";
import places from "../data/places.js"; // include extension to be safe

export default function Places() {
  return (
    <div className="page">
      <h2>Popular Tourist Places</h2>

      <div className="grid">
        {places.map((p) => (
          <article className="card" key={p.id}>
            <img src={p.img} alt={p.name} className="card-img" />
            <div className="card-body">
              <h3>{p.name}</h3>
              <p className="muted small">{p.description}</p>
              <p><strong>Cost:</strong> ₹{p.cost}</p>
              <div className="card-actions">
                <Link to={`/book/${p.id}`} className="btn small">Book Now</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

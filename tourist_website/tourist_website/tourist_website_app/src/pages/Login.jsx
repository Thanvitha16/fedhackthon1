import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    localStorage.setItem("travelerName", name.trim());
    navigate("/home");
  };

  return (
    <div className="login-page fade-in">
      <div className="login-card">
        <h1 className="logo">🌍 TravelX</h1>
        <p className="subtitle">Plan. Explore. Experience.</p>

        <form onSubmit={handleSubmit} className="form">
          <label className="label">Enter your name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aryan, Ananya..."
            className="input"
            autoFocus
          />

          <button className="btn large" type="submit">
            Continue →
          </button>
        </form>

        <p className="muted guest-link">
          Prefer to explore first?{" "}
          <Link to="/places" className="link">Browse as Guest</Link>
        </p>
      </div>
    </div>
  );
}

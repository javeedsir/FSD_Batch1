import React from "react"; 
import { Link } from "react-router-dom"; 
import "../../styles/home.css"; 
function HomePage() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-badge">Flight Booking At Fingertip</span>

            <h1 className="hero-title">
              SimplyFly <span></span>
            </h1>

            <p className="hero-subtitle">
              Experience seamless flight booking with comfort, convenience, and confidence.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="btn-register">
                New User
              </Link>

              <Link to="/login" className="btn-login">
                Login
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <h3>300+</h3>
                <p>Flights</p>
              </div>

              <div>
                <h3>100+</h3>
                <p>Destinations</p>
              </div>

              <div>
                <h3>24/7</h3>
                <p>Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
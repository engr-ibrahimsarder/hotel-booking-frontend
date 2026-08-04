import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section className="about-us-section container">
      <div className="about-us-grid">
        {/* Left Side: Image & Badges */}
        <div className="about-us-image-container">
          <div className="years-badge">
            <span className="years-number">16</span>
            <div className="years-text">
              <span className="years-word">Years</span>
              <span className="years-sub">of Services</span>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1596436889106-be35e843f974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Receptionist" className="about-main-img" />
          
          {/* Sparkles using SVG to match design closely */}
          <svg className="sparkle-icon sparkle-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0L13.8 8.2L22 10L13.8 11.8L12 20L10.2 11.8L2 10L10.2 8.2L12 0Z" fill="#e8a96d"/>
          </svg>
          <svg className="sparkle-icon sparkle-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0L13.5 8.5L22 10L13.5 11.5L12 20L10.5 11.5L2 10L10.5 8.5L12 0Z" fill="#e8a96d"/>
          </svg>
        </div>

        {/* Right Side: Content */}
        <div className="about-us-content">
          <div className="watermark">ABOUT US</div>
          <div className="section-header">
            {/* Small decorative ornament SVG */}
            <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginBottom: '0.5rem'}}>
              <path d="M25 10C20 10 20 5 15 5C10 5 10 15 5 15M35 10C40 10 40 5 45 5C50 5 50 15 55 15M30 14C32.2091 14 34 12.2091 34 10C34 7.79086 32.2091 6 30 6C27.7909 6 26 7.79086 26 10C26 12.2091 27.7909 14 30 14Z" stroke="#245852" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="subtitle">ABOUT US</p>
            <h2 className="title">Luxurious Comfort,<br />Timeless Elegance Awaits</h2>
          </div>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.
          </p>

          <div className="stats-container">
            <div className="stat">
              <h3>50+</h3>
              <p>Luxury Rooms</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <h3>60,000+</h3>
              <p>Happy Guests</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <h3>99%</h3>
              <p>Guest Satisfaction</p>
            </div>
          </div>

          <div className="signature-section">
            <h4 className="signature">Jenny Alexander</h4>
            <p className="owner-text">Jenny Alexander &bull; Owner</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

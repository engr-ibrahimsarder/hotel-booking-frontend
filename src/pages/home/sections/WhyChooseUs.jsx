import React from 'react';
import { Check } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us-section">
      <div className="wcu-watermark">WHY CHOOSE US</div>
      
      <div className="container relative">
        <div className="wcu-header-container text-center">
          <div className="facilities-ornament">
            <span className="ornament-line"></span>
            <span className="ornament-icon">⚜</span>
            <span className="ornament-line"></span>
          </div>
          <p className="wcu-eyebrow">WHY CHOOSE US</p>
          <h2 className="wcu-title">Discover Comfort Like<br/>Never Before</h2>
        </div>

        <div className="wcu-content-grid">
          
          {/* Left Column - Images */}
          <div className="wcu-images-column">
            <div className="wcu-image-left">
              <div className="wcu-img-wrapper">
                <img 
                  src="https://picsum.photos/seed/hotelbed/800/1000" 
                  alt="Hotel Room" 
                  onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22500%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231a2421%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d89b65%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%3EReplace%20Image%3C%2Ftext%3E%3C%2Fsvg%3E"; }}
                />
              </div>
              
              {/* Floating Reviews Box */}
              <div className="wcu-reviews-card">
                <div className="wcu-avatars">
                  <img src="https://picsum.photos/seed/face1/100/100" alt="User 1" onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231a2421%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2220%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2295%22%20r%3D%2235%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3C%2Fsvg%3E"; }} />
                  <img src="https://picsum.photos/seed/face2/100/100" alt="User 2" onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23245852%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2220%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2295%22%20r%3D%2235%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3C%2Fsvg%3E"; }} />
                  <img src="https://picsum.photos/seed/face3/100/100" alt="User 3" onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231a2421%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2220%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2295%22%20r%3D%2235%22%20fill%3D%22%23fff%22%20opacity%3D%220.2%22%2F%3E%3C%2Fsvg%3E"; }} />
                  <div className="wcu-avatar-plus">+</div>
                </div>
                <div className="wcu-reviews-text">
                  <span className="wcu-stars-count">4.9 Star</span>
                  <span className="wcu-reviews-label">Reviews</span>
                </div>
              </div>
            </div>

            <div className="wcu-image-right">
              <div className="wcu-img-wrapper">
                <img 
                  src="https://picsum.photos/seed/hotelspa/600/1000" 
                  alt="Hotel Service" 
                  onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22500%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231a2421%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d89b65%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%3EReplace%20Image%3C%2Ftext%3E%3C%2Fsvg%3E"; }}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="wcu-text-column">
            <p className="wcu-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.
            </p>

            <div className="wcu-stats-divider"></div>

            <div className="wcu-stats-grid">
              <div className="wcu-stat-item">
                <h3>125<span>+</span></h3>
                <p>Staff Members</p>
              </div>
              <div className="wcu-stat-divider"></div>
              <div className="wcu-stat-item">
                <h3>20<span>+</span></h3>
                <p>Amenities</p>
              </div>
              <div className="wcu-stat-divider"></div>
              <div className="wcu-stat-item">
                <h3>24/7</h3>
                <p>Booking Availability</p>
              </div>
            </div>

            <div className="wcu-stats-divider"></div>

            <ul className="wcu-features-list">
              <li>
                <div className="check-icon-wrapper">
                  <Check size={14} strokeWidth={4} color="#ffffff" />
                </div>
                Luxurious & Comfortable Accommodations
              </li>
              <li>
                <div className="check-icon-wrapper">
                  <Check size={14} strokeWidth={4} color="#ffffff" />
                </div>
                Exceptional Service & Hospitality
              </li>
              <li>
                <div className="check-icon-wrapper">
                  <Check size={14} strokeWidth={4} color="#ffffff" />
                </div>
                Delicious Dining Options
              </li>
            </ul>

            <button className="wcu-btn-learn">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

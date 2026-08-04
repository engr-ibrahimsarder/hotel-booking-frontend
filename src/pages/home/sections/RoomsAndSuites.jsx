import React from 'react';
import { BedDouble, Bath, Square, Star, Play } from 'lucide-react';
import './RoomsAndSuites.css';

const fallbackImages = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
];

const RoomsAndSuites = ({ loading, hotels, navigate }) => {
  return (
    <section className="section rooms-suites-section container">
      {/* Header matching the design */}
      <div className="rooms-suites-header">
        <div className="rooms-watermark">ROOMS & SUITES</div>
        <div className="rooms-ornament">
          <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 10C20 10 20 5 15 5C10 5 10 15 5 15M35 10C40 10 40 5 45 5C50 5 50 15 55 15M30 14C32.2091 14 34 12.2091 34 10C34 7.79086 32.2091 6 30 6C27.7909 6 26 7.79086 26 10C26 12.2091 27.7909 14 30 14Z" stroke="#d89b65" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="rooms-subtitle">ROOMS & SUITES</p>
        <h2 className="rooms-title">Luxury Rooms & Suites</h2>
      </div>

      {loading ? (
        <div className="loader">Loading rooms...</div>
      ) : (
        <div className="rooms-grid">
          {hotels.map((room, idx) => (
            <div 
              className="room-card" 
              key={room.id || idx}
              onClick={() => navigate(`/hotels/${room.id}`)}
            >
              <div className="room-img-wrapper">
                <img 
                  src={room.imageUrl || fallbackImages[idx % fallbackImages.length]} 
                  alt={room.name} 
                  className="room-img"
                />
                {/* Optional play button for first few to match design visually */}
                {idx === 0 && (
                  <div className="play-btn-overlay">
                    <Play size={24} fill="white" stroke="white" />
                  </div>
                )}
                <div className="room-badge">
                  {idx % 2 === 0 ? 'Luxury Room' : 'Luxury Suites'}
                </div>
              </div>
              
              <div className="room-content">
                <div className="room-price-rating">
                  <div className="room-price">
                    <span className="price-amount">${room.base_price || 150}</span>
                    <span className="price-period">/night</span>
                  </div>
                  <div className="room-rating">
                    <Star size={16} fill="#d89b65" color="#d89b65" />
                    <span>{room.rating || '4.9'}</span>
                  </div>
                </div>
                
                <h3 className="room-name">{room.name || 'Standard Rooms'}</h3>
                
                <div className="room-specs">
                  <div className="spec">
                    <BedDouble size={16} color="#245852" />
                    <span>{room.beds || 1} Bed</span>
                  </div>
                  <div className="spec">
                    <Bath size={16} color="#d89b65" />
                    <span>{room.baths || 1} Bath</span>
                  </div>
                  <div className="spec">
                    <Square size={16} color="#245852" />
                    <span>{room.sqft || 300} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="load-more-container">
        <button className="btn btn-outline load-more-btn" onClick={() => navigate('/hotels')}>
          Load More
        </button>
      </div>
    </section>
  );
};

export default RoomsAndSuites;

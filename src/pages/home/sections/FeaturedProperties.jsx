import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin, BedDouble, Bath, Square } from 'lucide-react';

const FeaturedProperties = ({ loading, featuredHotels }) => {
  return (
    <section className="section featured-section container">
      <div className="section-header-centered">
        <p className="section-eyebrow">FEATURED PROPERTIES</p>
        <div className="section-title-row">
          <h2>Handpicked Homes For You</h2>
          <Link to="/hotels" className="view-all-link">View All Properties <ArrowRight size={16} /></Link>
        </div>
      </div>
      
      {loading ? (
        <div className="loader">Loading properties...</div>
      ) : (
        <div className="properties-grid">
          {featuredHotels.map((hotel, idx) => (
            <div className="property-card" key={hotel.id}>
              <div className="property-img-wrapper">
                <div className="property-badge">{idx === 1 ? 'For Rent' : 'For Sale'}</div>
                <button className="property-fav"><Heart size={18} /></button>
                <img 
                  src={hotel.imageUrl || `https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&sig=${idx}`} 
                  alt={hotel.name} 
                />
              </div>
              <div className="property-content">
                <h3 className="property-title">{hotel.name}</h3>
                <p className="property-location"><MapPin size={14} /> {hotel.city}, {hotel.address}</p>
                
                <div className="property-specs">
                  <span className="spec"><BedDouble size={16}/> 4 Beds</span>
                  <span className="spec"><Bath size={16}/> 3 Baths</span>
                  <span className="spec"><Square size={16}/> 2500 Sqft</span>
                </div>
                
                <div className="property-footer">
                  <span className="property-price">
                    ${hotel.base_price || 450} <span className="price-period">/night</span>
                  </span>
                  <Link to={`/hotels/${hotel.id}`} className="property-link">Details <ArrowRight size={16}/></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProperties;

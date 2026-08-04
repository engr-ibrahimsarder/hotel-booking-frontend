import { Link } from 'react-router-dom';
import { MapPin, Star, Wifi, Coffee, Waves, ShieldCheck } from 'lucide-react';
import './HotelCard.css';

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card glass-panel">
      <div className="hotel-card-image">
        {/* Placeholder image if no media gallery exists */}
        <img 
          src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
          alt={hotel.name} 
        />
        <div className="hotel-card-badge">Top Rated</div>
      </div>
      <div className="hotel-card-content">
        <div>
          <div className="hotel-card-header">
            <h3 className="hotel-name" title={hotel.name}>{hotel.name}</h3>
            <div className="hotel-rating">
              <Star size={15} fill="var(--accent)" color="var(--accent)" />
              <span>{Number(hotel.rating || 4.8).toFixed(1)}</span>
            </div>
          </div>
          
          <div className="hotel-location">
            <MapPin size={15} />
            <span>{hotel.city}, {hotel.address}</span>
          </div>

          <div className="hotel-amenities">
            <span className="amenity-item" title="Free WiFi"><Wifi size={13} /> WiFi</span>
            <span className="amenity-item" title="Swimming Pool"><Waves size={13} /> Pool</span>
            <span className="amenity-item" title="Breakfast Included"><Coffee size={13} /> Breakfast</span>
            <span className="amenity-item" title="Verified Luxury"><ShieldCheck size={13} /> Verified</span>
          </div>
          
          <p className="hotel-description">
            {hotel.description?.substring(0, 95)}...
          </p>
        </div>
        
        <div className="hotel-card-footer">
          <div className="hotel-price">
            <span className="price-label">Starts from</span>
            <span className="price-value">${hotel.base_price || hotel.price || 150}<span className="price-unit">/night</span></span>
          </div>
          <Link to={`/hotels/${hotel.id}`} className="btn btn-primary card-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;

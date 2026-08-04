import React from 'react';
import { Utensils, Waves, Wifi, Sparkles, Car, Dumbbell } from 'lucide-react';
import './HotelFacilities.css';

const facilities = [
  {
    id: 1,
    title: 'Breakfast Included',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Utensils,
    active: true
  },
  {
    id: 2,
    title: 'Swimming Pool',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Waves,
    active: false
  },
  {
    id: 3,
    title: 'High Speed Wifi',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Wifi,
    active: false
  },
  {
    id: 4,
    title: 'Spa & Wellness',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Sparkles,
    active: false
  },
  {
    id: 5,
    title: 'Pick Up & Drop',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Car,
    active: false
  },
  {
    id: 6,
    title: 'Fitness Hub',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
    icon: Dumbbell,
    active: false
  }
];

const HotelFacilities = () => {
  return (
    <section className="hotel-facilities-section">
      <div className="container">
        {/* Header matching the design */}
        <div className="facilities-header-container">
        <div className="facilities-watermark">HOTEL FACILITIES</div>
        
        <div className="facilities-header">
          <div className="facilities-ornament">
            <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M25 10C20 10 20 5 15 5C10 5 10 15 5 15M35 10C40 10 40 5 45 5C50 5 50 15 55 15M30 14C32.2091 14 34 12.2091 34 10C34 7.79086 32.2091 6 30 6C27.7909 6 26 7.79086 26 10C26 12.2091 27.7909 14 30 14Z" stroke="#245852" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="facilities-subtitle">HOTEL FACILITIES</p>
          <h2 className="facilities-title">Relax with Premium Facilities</h2>
        </div>
      </div>

      <div className="facilities-grid">
        {facilities.map((facility) => {
          const IconComponent = facility.icon;
          return (
            <div className={`facility-card ${facility.active ? 'active' : ''}`} key={facility.id}>
              <div className="facility-icon-wrapper">
                <IconComponent size={32} strokeWidth={1.5} className="facility-icon" />
              </div>
              <h3 className="facility-card-title">{facility.title}</h3>
              <p className="facility-card-desc">{facility.description}</p>
              
              {/* Background watermark icon */}
              <div className="facility-icon-watermark">
                <IconComponent size={140} strokeWidth={1} />
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};

export default HotelFacilities;

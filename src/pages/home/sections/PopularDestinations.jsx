import React from 'react';

const PopularDestinations = () => {
  return (
    <section className="section destinations-section container">
      <div className="section-header-centered text-center">
        <p className="section-eyebrow">EXPLORE</p>
        <h2>Trending Locations</h2>
      </div>
      <div className="destinations-layout">
        <div className="dest-card dest-large">
          <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Dubai" />
          <div className="dest-overlay">
            <h3>Dubai, UAE</h3>
            <p>85+ Luxury Hotels</p>
          </div>
        </div>
        <div className="dest-card">
          <img src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Paris" />
          <div className="dest-overlay">
            <h3>Paris, France</h3>
            <p>120+ Hotels</p>
          </div>
        </div>
        <div className="dest-card">
          <img src="https://images.unsplash.com/photo-1516483638261-f40af5a52c17?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Maldives" />
          <div className="dest-overlay">
            <h3>Maldives</h3>
            <p>40+ Resorts</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;

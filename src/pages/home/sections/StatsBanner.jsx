import React from 'react';
import { Home as HomeIcon, Users, MapPin, Award } from 'lucide-react';

const StatsBanner = () => {
  return (
    <section className="stats-banner">
      <div className="container stats-container">
        <div className="stat-item">
          <HomeIcon size={32} />
          <h2>10K+</h2>
          <p>Properties Listed</p>
        </div>
        <div className="stat-item">
          <Users size={32} />
          <h2>5K+</h2>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item">
          <MapPin size={32} />
          <h2>50+</h2>
          <p>Locations</p>
        </div>
        <div className="stat-item">
          <Award size={32} />
          <h2>15+</h2>
          <p>Years of Experience</p>
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;

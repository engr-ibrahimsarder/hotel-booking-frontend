import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home as HomeIcon, Briefcase, TrendingUp, HeadphonesIcon } from 'lucide-react';

const ServicesSection = () => {
  return (
    <section className="section services-section container">
      <div className="services-grid">
        <div className="services-content">
          <p className="section-eyebrow">OUR SERVICES</p>
          <h2>We Make Your Property Journey Seamless</h2>
          <p className="services-desc">
            From finding the perfect home to closing the deal, we're here to make every step smooth and stress-free. Trust our expertise to guide you home.
          </p>
          <Link to="/hotels" className="btn btn-primary mt-4">
            Explore Services <ArrowRight size={18} style={{ marginLeft: '8px' }} />
          </Link>
        </div>
        
        <div className="services-features-grid">
          <div className="service-card">
            <div className="service-icon"><HomeIcon size={24} /></div>
            <h4>Property Buying</h4>
            <p>Find the perfect property that matches your lifestyle and budget.</p>
            <Link to="/hotels" className="service-link">Learn More <ArrowRight size={14}/></Link>
          </div>
          <div className="service-card">
            <div className="service-icon"><Briefcase size={24} /></div>
            <h4>Property Selling</h4>
            <p>List your property with us and get the best value in the market.</p>
            <Link to="/contact" className="service-link">Learn More <ArrowRight size={14}/></Link>
          </div>
          <div className="service-card">
            <div className="service-icon"><TrendingUp size={24} /></div>
            <h4>Property Investment</h4>
            <p>Smart investment options for a secure and profitable future.</p>
            <Link to="/about" className="service-link">Learn More <ArrowRight size={14}/></Link>
          </div>
          <div className="service-card">
            <div className="service-icon"><HeadphonesIcon size={24} /></div>
            <h4>Consultation</h4>
            <p>Get expert advice from our property specialists anytime.</p>
            <Link to="/contact" className="service-link">Learn More <ArrowRight size={14}/></Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

import React from 'react';

const CategoriesSection = () => {
  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-header-centered text-center">
          <p className="section-eyebrow">PROPERTY TYPES</p>
          <h2>Find What Moves You</h2>
        </div>
        <div className="categories-grid">
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Villas" />
            <div className="category-overlay">
              <h3>Luxury Villas</h3>
              <p>120 Properties</p>
            </div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Apartments" />
            <div className="category-overlay">
              <h3>Modern Apartments</h3>
              <p>85 Properties</p>
            </div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Resorts" />
            <div className="category-overlay">
              <h3>Beach Resorts</h3>
              <p>40 Properties</p>
            </div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Penthouses" />
            <div className="category-overlay">
              <h3>Penthouses</h3>
              <p>25 Properties</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

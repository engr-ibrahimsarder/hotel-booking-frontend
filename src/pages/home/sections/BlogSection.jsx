import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const BlogSection = () => {
  return (
    <section className="section blog-section container">
      <div className="section-header-centered">
        <p className="section-eyebrow">OUR BLOG</p>
        <div className="section-title-row">
          <h2>Latest News & Insights</h2>
          <Link to="/about" className="view-all-link">View All Articles <ArrowRight size={16} /></Link>
        </div>
      </div>
      
      <div className="blog-grid">
        <div className="blog-card">
          <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Blog 1" />
          <div className="blog-content">
            <p className="blog-meta">May 10, 2026 • Travel Guide</p>
            <h3>Top 10 Luxury Resorts for Your Summer Holiday</h3>
            <Link to="/about" className="blog-link">Read More <ArrowRight size={14} /></Link>
          </div>
        </div>
        <div className="blog-card">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Blog 2" />
          <div className="blog-content">
            <p className="blog-meta">May 8, 2026 • Resort Experience</p>
            <h3>How to Make the Most of Your All-Inclusive Stay</h3>
            <Link to="/about" className="blog-link">Read More <ArrowRight size={14} /></Link>
          </div>
        </div>
        <div className="blog-card">
          <img src="https://images.unsplash.com/photo-1517840901100-8179e982acb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Blog 3" />
          <div className="blog-content">
            <p className="blog-meta">May 5, 2026 • Hospitality</p>
            <h3>Experience Ultimate Wellness at Our Seaside Spa</h3>
            <Link to="/about" className="blog-link">Read More <ArrowRight size={14} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

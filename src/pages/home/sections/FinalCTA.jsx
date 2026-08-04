import React from 'react';
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  return (
    <section className="final-cta-section container">
      <div className="cta-box glass-panel">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of satisfied clients who found their dream property with us.</p>
        <div className="cta-actions">
          <Link to="/register" className="btn btn-primary btn-lg">Create an Account</Link>
          <Link to="/hotels" className="btn btn-outline btn-lg">Browse Properties</Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const hideOnRoutes = ['/dashboard', '/user-dashboard', '/admin'];
  
  if (hideOnRoutes.some(route => location.pathname.startsWith(route))) {
    return null;
  }

  return (
    <footer className="site-footer">
      {/* Main Footer */}
      <div className="footer-main container">
        <div className="footer-col footer-brand">
          <Link to="/" className="footer-logo">
            <Home className="nav-icon" size={26} />
            <span>Luxora</span>
          </Link>
          <p className="footer-desc">
            Experience seamless booking, premium stays, and unmatched world-class hospitality for your perfect dream getaway.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/hotels">Rooms & Suites</Link>
          <Link to="/about">About Resort</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/hotels">Services & Spa</Link>
        </div>

        <div className="footer-col">
          <h4>Our Stays</h4>
          <Link to="/hotels">Deluxe Rooms</Link>
          <Link to="/hotels">Luxury Suites</Link>
          <Link to="/hotels">Seaview Villas</Link>
          <Link to="/hotels">Family Resorts</Link>
          <Link to="/hotels">Special Deals</Link>
        </div>

        <div className="footer-col">
          <h4>Support & FAQs</h4>
          <Link to="/contact">Help Center</Link>
          <Link to="/contact">Booking Policies</Link>
          <Link to="/contact">Cancellation & Refund</Link>
          <Link to="/contact">Guest FAQs</Link>
          <Link to="/about">Privacy Policy</Link>
        </div>

        <div className="footer-col contact-col">
          <h4>Contact Resort</h4>
          <div className="contact-item">
            <MapPin size={16} />
            <span>Marine Drive Road,<br/>Cox's Bazar, Bangladesh</span>
          </div>
          <div className="contact-item">
            <Phone size={16} />
            <span>+880 1700 000000</span>
          </div>
          <div className="contact-item">
            <Mail size={16} />
            <span>support@luxora.com</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Luxora Hotels & Resorts. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

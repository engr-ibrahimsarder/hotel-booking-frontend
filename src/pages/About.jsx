import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Star, Globe, Clock, Award, Users } from 'lucide-react';
import hotelHero from '../assets/hotel_hero.png';
import hotelStory from '../assets/hotel_story.png';
import hotelCta from '../assets/hotel_cta.png';
import './About.css';

const About = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero" style={{ backgroundImage: `url(${hotelHero})` }}>
                <div className="about-hero-overlay"></div>
                <div className="container about-hero-content fade-in-up">
                    <span className="badge-premium">Discover Luxora</span>
                    <h1 className="text-gradient">Redefining Luxury Travel</h1>
                    <p>Experience the world's most extraordinary destinations with unparalleled comfort and seamless booking.</p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="about-story section container">
                <div className="story-grid">
                    <div className="story-text slide-in-left">
                        <h2>Our Story</h2>
                        <div className="accent-line"></div>
                        <p>
                            Founded in 2026, <strong>Luxora</strong> was born from a simple yet ambitious vision: 
                            to make luxury travel accessible, transparent, and effortlessly enjoyable. 
                            We realized that finding the perfect stay shouldn't be a chore, but the beginning of an unforgettable journey.
                        </p>
                        <p>
                            Today, we connect thousands of travelers with premium hotels, resorts, and exclusive properties worldwide. 
                            Our platform is built on trust, innovation, and an unwavering commitment to hospitality excellence.
                        </p>
                        <div className="stats-row mt-4">
                            <div className="stat-item">
                                <h3>500+</h3>
                                <span>Premium Hotels</span>
                            </div>
                            <div className="stat-item">
                                <h3>50K+</h3>
                                <span>Happy Guests</span>
                            </div>
                            <div className="stat-item">
                                <h3>120</h3>
                                <span>Countries</span>
                            </div>
                        </div>
                    </div>
                    <div className="story-image slide-in-right">
                        <div className="image-wrapper">
                            <img src={hotelStory} alt="Luxury Hotel Lobby" />
                            <div className="floating-card glass-panel-inner">
                                <Star size={24} className="text-warning" />
                                <div>
                                    <h4>4.9/5</h4>
                                    <span>Average Rating</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="about-values section">
                <div className="container">
                    <div className="section-header text-center fade-in-up">
                        <h2>Our Core Values</h2>
                        <p>The principles that guide everything we do at Luxora.</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Shield size={28} /></div>
                            <h3>Trust & Security</h3>
                            <p>Your data and payments are protected by enterprise-grade security. We only partner with verified, high-quality properties.</p>
                        </div>
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Globe size={28} /></div>
                            <h3>Global Reach</h3>
                            <p>From bustling city centers to remote tropical islands, our curated selection of properties spans across the globe.</p>
                        </div>
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Star size={28} /></div>
                            <h3>Uncompromised Quality</h3>
                            <p>We handpick every hotel on our platform to ensure it meets our strict standards for luxury, cleanliness, and service.</p>
                        </div>
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Clock size={28} /></div>
                            <h3>24/7 Support</h3>
                            <p>Travel doesn't sleep, and neither do we. Our dedicated concierge team is available around the clock to assist you.</p>
                        </div>
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Award size={28} /></div>
                            <h3>Best Price Guarantee</h3>
                            <p>We negotiate directly with property owners to bring you exclusive rates and unparalleled value for your money.</p>
                        </div>
                        <div className="value-card glass-panel hover-lift">
                            <div className="icon-box"><Users size={28} /></div>
                            <h3>Community First</h3>
                            <p>We believe in sustainable tourism that benefits local communities and respects the environments we operate in.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta">
                <div className="container">
                    <div className="cta-content glass-panel text-center" style={{ backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.6)), url(${hotelCta})` }}>
                        <h2>Ready for your next adventure?</h2>
                        <p>Join thousands of satisfied travelers and book your dream stay today.</p>
                        <div className="cta-actions mt-4">
                            <Link to="/hotels" className="btn btn-primary btn-lg">Explore Hotels</Link>
                            <Link to="/register" className="btn btn-outline btn-lg ml-3">Create Account</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;

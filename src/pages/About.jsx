import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Award, Leaf, Globe, Users, Compass, CheckCircle2 } from 'lucide-react';
import './About.css';

const About = () => {
  const timelineData = [
    {
      year: "2008",
      title: "The Visionary Inception",
      desc: "Inaugurated our premier seaside retreat in Cox's Bazar with 24 bespoke suites overlooking the uninterrupted ocean waves."
    },
    {
      year: "2014",
      title: "Eco-Luxury Accreditation",
      desc: "Awarded international five-star environmental honors for implementing 100% solar heating and organic water filtration."
    },
    {
      year: "2019",
      title: "Global Hospitality Award",
      desc: "Recognized among Asia's top luxury coastal resorts, renowned for exclusive private spas and world-class culinary excellence."
    },
    {
      year: "2024 & Beyond",
      title: "Seaview Villa Sanctuary",
      desc: "Expanded to 80+ luxury private villas featuring cantilevered infinity pools, personal butler service, and private yacht charters."
    }
  ];

  const teamMembers = [
    {
      name: "Elena Rostova",
      role: "Vice President of Guest Experience",
      bio: "With over two decades managing European palace hotels, Elena curates every VIP stay with warmth and aristocratic grace.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chef Marco Bellini",
      role: "Master Culinary Director",
      bio: "Michelin-trained artisan blending authentic coastal seafood with gourmet Mediterranean artistry across our signature dining rooms.",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Tariq Rahman",
      role: "Head of Sustainable Architecture",
      bio: "Pioneering eco-friendly tropical resort structures that blend effortlessly with natural cliffs, lush forests, and shoreline contours.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  const ecoPledges = [
    {
      title: "100% Renewable Solar Heating",
      desc: "All villa swimming pools and thermal spa baths are sustainably warmed by state-of-the-art hidden solar arrays."
    },
    {
      title: "Marine & Coral Reef Protection",
      desc: "We sponsor local coastal preservation programs and maintain a strictly zero-single-use-plastic policy across the resort."
    },
    {
      title: "Farm-to-Table Organic Harvest",
      desc: "Our kitchens procure 85% of produce from indigenous organic valley farmers and sustainable local deep-sea fishermen."
    },
    {
      title: "Support for Local Artisans",
      desc: "Every suite is decorated with handwoven silk drapery and carved teakwood furniture crafted by talented traditional heritage artisans."
    }
  ];

  return (
    <div className="about-luxury-page">
      {/* 1. Hero Showcase */}
      <section className="about-hero-showcase">
        <div className="about-hero-inner">
          <div className="luxury-tag">
            <Sparkles size={16} /> Heritage & Excellence
          </div>
          <h1 className="about-hero-title">Where Untouched Nature Meets Architectural Opulence</h1>
          <p className="about-hero-sub">
            Founded in 2008, Luxora was envisioned not simply as a resort, but as a sanctuary of timeless elegance, tailored privacy, and harmonious environmental stewardship.
          </p>
        </div>
      </section>

      {/* 2. Editorial Heritage Walk */}
      <section className="heritage-section container">
        <div className="heritage-grid">
          <div className="heritage-text">
            <h2>A Symphony of Comfort on the Edge of the Horizon</h2>
            <p>
              Perched along pristine golden sands and vibrant ocean vistas, Luxora Hotels & Resorts redefines tropical hospitality. Each architectural curve and botanical courtyard has been thoughtfully engineered to invite soothing sea breezes and glorious sunset glow.
            </p>
            <p>
              Whether seeking solitary serenity, romantic celebration, or multi-generational family bonding, our dedicated concierge ensures every passing hour feels like a cherished dream.
            </p>
            <div className="quote-box">
              <p>"True luxury lies not merely in crystal chandeliers, but in intuitive empathy, unruffled tranquility, and authentic warmth."</p>
              <span className="quote-author">&mdash; Jenny Alexander, Founder & Proprietor</span>
            </div>
          </div>
          <div className="heritage-visuals">
            <img 
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" 
              alt="Luxora Infinity Pool" 
              className="main-heritage-img"
            />
            <div className="badge-floating">
              <h4>99.4%</h4>
              <p>Verified Guest Satisfaction & Repeat Stay Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Timeline Section */}
      <section className="timeline-section">
        <div className="section-title-center">
          <div className="luxury-tag">
            <Compass size={16} /> Our Milestones
          </div>
          <h2>A Legacy Built Over Two Decades</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
            Explore how a boutique shoreline haven evolved into one of South Asia's most acclaimed luxury hotel brand destinations.
          </p>
        </div>
        <div className="timeline-grid">
          {timelineData.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-year">{item.year}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Leadership Team */}
      <section className="team-section container">
        <div className="section-title-center">
          <div className="luxury-tag">
            <Users size={16} /> Artisans of Comfort
          </div>
          <h2>Meet the Curators of Your Stay</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
            Behind every immaculate room and gastronomic masterpiece is our team of dedicated global hospitality masters.
          </p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="team-card">
              <div className="team-img-wrapper">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="team-info">
                <h4>{member.name}</h4>
                <div className="team-role">{member.role}</div>
                <p>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Sustainability & Eco-Pledge */}
      <section className="eco-pledge-section container">
        <div className="eco-pledge-box">
          <div className="eco-text">
            <div className="luxury-tag">
              <Leaf size={16} /> Conscious Luxury
            </div>
            <h2 style={{ fontSize: '2.3rem', color: '#fff', margin: '1rem 0' }}>Our Commitment to the Earth & Community</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '2rem' }}>
              We believe that premier hospitality must protect and nourish the surrounding environment. Our green operations guarantee that future generations will experience these tranquil shores in unblemished grandeur.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ backgroundColor: '#d89b65', padding: '0.9rem 2.2rem', fontWeight: '700' }}>
              Inquire About Eco-Stays
            </Link>
          </div>
          <div className="eco-list">
            {ecoPledges.map((pledge, idx) => (
              <div key={idx} className="eco-item">
                <CheckCircle2 size={24} className="eco-icon" />
                <div>
                  <h4>{pledge.title}</h4>
                  <p>{pledge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

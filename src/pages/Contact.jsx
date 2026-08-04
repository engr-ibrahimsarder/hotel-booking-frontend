import React, { useState } from 'react';
import { toast } from 'sonner';
import { Phone, Mail, MapPin, Clock, Sparkles, Send, MessageSquare, Shield, CheckCircle2 } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Room Reservations',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('✨ VIP Inquiry Transmitted! Our senior concierge team will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Room Reservations',
      message: ''
    });
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const infoCards = [
    {
      icon: <Phone size={26} />,
      title: "Reservations & Bookings",
      desc: "Call our VIP concierge toll-free for immediate booking assistance and seasonal suite availability.",
      highlight: "+880 1700 000000"
    },
    {
      icon: <Mail size={26} />,
      title: "Concierge & Spa Inquiries",
      desc: "Email our personalized hospitality advisors to tailor your private dining, spa, and transit itineraries.",
      highlight: "concierge@luxora.com"
    },
    {
      icon: <MessageSquare size={26} />,
      title: "Events & Weddings",
      desc: "Plan breathtaking beachfront wedding ceremonies, corporate conventions, and private celebrations.",
      highlight: "events@luxora.com"
    },
    {
      icon: <MapPin size={26} />,
      title: "Resort Sanctuary Address",
      desc: "Nestled along the panoramic coast with complimentary luxury limousine airport shuttle services.",
      highlight: "Marine Drive Road, Cox's Bazar"
    }
  ];

  return (
    <div className="contact-page">
      {/* Header */}
      <div className="contact-header container">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', background: 'rgba(216, 155, 101, 0.15)', border: '1px solid rgba(216, 155, 101, 0.4)', borderRadius: '30px', color: '#d89b65', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
          <Sparkles size={16} /> Personalized Service
        </div>
        <h1>Connect with Our VIP Concierge</h1>
        <p>Whether inquiring about suite reservations, private helicopter transit, or custom event planning, our dedicated hospitality directors are at your utter disposal 24/7.</p>
      </div>

      {/* Info Cards Grid */}
      <div className="contact-info-grid container">
        {infoCards.map((card, idx) => (
          <div key={idx} className="contact-info-card glass-panel">
            <div className="contact-icon-box">
              {card.icon}
            </div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <div className="contact-highlight">{card.highlight}</div>
          </div>
        ))}
      </div>

      {/* Main Form & Side Details */}
      <section className="contact-main-section container">
        <div className="contact-box-grid glass-panel">
          {/* Left Form */}
          <div className="contact-form-wrap">
            <form onSubmit={handleSubmit} className="contact-form">
              <h2>Send a Custom Inquiry</h2>
              <p className="contact-form-desc">Please share your preferences, and our senior concierge will respond within 2 hours.</p>
              
              {submitted && (
                <div className="success-message">
                  <CheckCircle2 size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                  Thank you! Your VIP inquiry has been transmitted to our senior concierge team.
                </div>
              )}

              <div className="form-grid-2">
                <div>
                  <label>Full Name *</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="Lord / Lady / Dr. / Name" 
                    required 
                  />
                </div>
                <div>
                  <label>Email Address *</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="your.email@example.com" 
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div>
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    placeholder="+1 / +880 ..." 
                  />
                </div>
                <div>
                  <label>Inquiry Category</label>
                  <select name="subject" value={formData.subject} onChange={handleChange}>
                    <option value="Room Reservations">Room & Villa Reservations</option>
                    <option value="Private Spa & Dining">Private Spa & Fine Dining</option>
                    <option value="Weddings & Events">Weddings & Special Events</option>
                    <option value="Airport Limo Transit">VIP Airport Limousine Transit</option>
                    <option value="General Support">General Guest Concierge</option>
                  </select>
                </div>
              </div>

              <div className="form-group-full">
                <label>Special Requests or Itinerary Notes</label>
                <textarea 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  rows={4} 
                  placeholder="Tell us about preferred dates, anniversary celebrations, dietary requirements, or suite customization..."
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Transmit to VIP Concierge
              </button>
            </form>
          </div>

          {/* Right Side Info */}
          <div className="contact-side-info">
            <h3 className="side-title">Resort Hospitality Directory</h3>
            
            <div className="side-item">
              <Clock size={24} className="side-icon" />
              <div className="side-text">
                <h4>24/7 Front Desk & Concierge</h4>
                <p>Our multilingual guest service agents are on duty day and night to assist with real-time room upgrades and local excursions.</p>
              </div>
            </div>

            <div className="side-item">
              <Shield size={24} className="side-icon" />
              <div className="side-text">
                <h4>Exclusive Privacy & Discretion</h4>
                <p>We uphold absolute privacy protocols for diplomats, celebrities, and executives requiring secure private entrances and secluded villas.</p>
              </div>
            </div>

            <div className="side-item">
              <MapPin size={24} className="side-icon" />
              <div className="side-text">
                <h4>Private Helipad & Limo Access</h4>
                <p>Located on Marine Drive Road, just 15 minutes from Cox's Bazar Airport. Complimentary private shuttle available upon booking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

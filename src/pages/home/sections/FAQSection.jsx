import React, { useState } from 'react';
import { Phone, MessageCircle, Plus, Minus } from 'lucide-react';
import './FAQSection.css';

const faqs = [
  { 
    id: 1,
    question: "What time is check-in and check-out?", 
    answer: "Check-in time is generally from 3:00 PM onwards, and check-out is by 11:00 AM. Early check-in or late check-out can be requested subject to availability." 
  },
  { 
    id: 2,
    question: "What is the hotel's cancellation policy?", 
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua eiusmod tempor incididunt ut labore..." 
  },
  { 
    id: 3,
    question: "Does the hotel have on-site restaurants?", 
    answer: "Yes, we have multiple dining options including a fine dining restaurant, a casual cafe, and a rooftop bar. Room service is also available 24/7." 
  },
  { 
    id: 4,
    question: "What types of rooms are available?", 
    answer: "We offer Standard, Deluxe, Executive Suites, and our exclusive Presidential Suite. All rooms come with premium amenities and stunning views." 
  },
  { 
    id: 5,
    question: "Is parking available at the hotel?", 
    answer: "Yes, we offer both self-parking and valet parking for our guests in our secure underground facility for a daily fee." 
  },
  { 
    id: 6,
    question: "Does the hotel have event or meeting spaces?", 
    answer: "Absolutely. We have over 10,000 sq ft of flexible event space suitable for weddings, conferences, and intimate board meetings." 
  }
];

const FAQSection = () => {
  const [openId, setOpenId] = useState(2); // Default open second item to match screenshot

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="faq-watermark">FAQS</div>
      
      <div className="container relative">
        <div className="faq-header-container text-center">
          <div className="facilities-ornament faq-ornament">
            <span className="ornament-line"></span>
            <span className="ornament-icon">⚜</span>
            <span className="ornament-line"></span>
          </div>
          <p className="faq-eyebrow">FAQS</p>
          <h2 className="faq-title">Question? Look here.</h2>
        </div>

        <div className="faq-grid">
          {/* Left Column: Accordion */}
          <div className="faq-accordion">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              
              return (
                <div 
                  key={faq.id} 
                  className={`faq-item ${isOpen ? 'active' : ''}`}
                >
                  <div 
                    className="faq-question" 
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <h3>{faq.question}</h3>
                    <div className="faq-icon">
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </div>
                  
                  <div 
                    className="faq-answer-wrapper" 
                    style={{ height: isOpen ? 'auto' : '0px', opacity: isOpen ? 1 : 0 }}
                  >
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Right Column: Sidebar Cards */}
          <div className="faq-sidebar">
            <div className="faq-contact-card">
              <div className="faq-contact-icon">
                <MessageCircle size={40} color="#d89b65" fill="#d89b65" strokeWidth={1} />
              </div>
              <h3>You have different questions?</h3>
              <p>Our team will answer all your questions. We ensure a quick response.</p>
              <button className="faq-contact-btn">Contact Us</button>
            </div>
            
            <div className="faq-service-card">
              <div className="faq-service-icon-wrapper">
                <Phone size={24} color="#1a2421" />
              </div>
              <div className="faq-service-info">
                <p className="faq-service-eyebrow">Your Comfort, Our Priority</p>
                <h3>24/7 Service</h3>
                <p className="faq-phone">(000) 000-0000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

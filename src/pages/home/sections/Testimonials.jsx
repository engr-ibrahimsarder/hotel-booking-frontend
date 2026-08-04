import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { fetchReviews, fetchAllUsers } from '../../../services/api';
import './Testimonials.css';

const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [reviewsRes, usersRes] = await Promise.all([
          fetchReviews(),
          fetchAllUsers()
        ]);
        
        // Create user map
        const userMap = {};
        if (usersRes.data) {
          usersRes.data.forEach(u => {
            userMap[u.id] = u;
          });
        }
        setUsers(userMap);
        setReviews(reviewsRes.data || []);
      } catch (error) {
        console.error('Failed to fetch testimonials data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  // Fallback data if backend is empty
  const displayReviews = reviews.length > 0 ? reviews : [
    {
      id: 'demo1',
      rating: 5,
      comment: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      title: 'Professional and Friendly!',
      demoName: 'Jenny Wilson',
      demoAvatar: 'https://picsum.photos/seed/jenny/100/100'
    },
    {
      id: 'demo2',
      rating: 5,
      comment: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      title: 'Excellent Hospitality!',
      demoName: 'Bessie Cooper',
      demoAvatar: 'https://picsum.photos/seed/bessie/100/100'
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testi-watermark">GUEST REVIEWS</div>
      
      <div className="container relative">
        <div className="testi-header-container text-center">
          <div className="facilities-ornament testi-ornament">
            <span className="ornament-line"></span>
            <span className="ornament-icon">⚜</span>
            <span className="ornament-line"></span>
          </div>
          <p className="testi-eyebrow">GUEST REVIEWS</p>
          <h2 className="testi-title">What Our Satisfied<br/>Guests Are Saying</h2>
        </div>
        
        {loading ? (
          <div className="text-center" style={{ color: '#fff' }}>Loading reviews...</div>
        ) : (
          <>
            <div className="testi-grid">
              {displayReviews.slice(0, 2).map((review) => {
                const user = users[review.customer_id];
                const authorName = user ? (user.name || user.username) : (review.demoName || 'Happy Guest');
                const authorImg = review.demoAvatar || `https://picsum.photos/seed/${review.customer_id || review.id}/100/100`;
                
                // Determine title based on comment if not explicitly provided
                const title = review.title || (review.comment.length > 30 ? review.comment.substring(0, 30) + '...' : review.comment);

                return (
                  <div className="testi-card" key={review.id}>
                    <div className="testi-quote-bg">“</div>
                    <div className="testi-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill={i < review.rating ? "#d89b65" : "transparent"} color={i < review.rating ? "#d89b65" : "#ccc"} />
                      ))}
                      <span className="testi-rating-text">{review.rating}.0</span>
                    </div>
                    
                    <h3 className="testi-card-title">{title}</h3>
                    <p className="testi-card-text">{review.comment}</p>
                    
                    <div className="testi-author">
                      <div className="testi-author-img-wrapper">
                        <img 
                          src={authorImg} 
                          alt={authorName}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23ccc%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2220%22%20fill%3D%22%23fff%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2295%22%20r%3D%2235%22%20fill%3D%22%23fff%22%20opacity%3D%220.8%22%2F%3E%3C%2Fsvg%3E";
                          }}
                        />
                      </div>
                      <div className="testi-author-info">
                        <h4>{authorName}</h4>
                        <p>Happy Guest</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="testi-pagination">
              <span className="testi-dot active"></span>
              <span className="testi-dot"></span>
              <span className="testi-dot"></span>
              <span className="testi-dot"></span>
              <span className="testi-dot"></span>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Testimonials;

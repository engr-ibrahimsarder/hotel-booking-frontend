import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMyBookings, getMyProfile, updateMyProfile } from '../services/api';
import { User, Calendar, CreditCard, Settings } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState({ name: '', email: '', phone: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    // Decode user id from dummy token
    let userId = 1;
    try {
      const decoded = atob(token);
      userId = decoded.split(':')[0];
    } catch(err) {
      console.log('Using default userId');
    }

    const loadDashboardData = async () => {
      try {
        const profileRes = await getMyProfile();
        const profileData = profileRes.data?.data || profileRes.data || {};
        setUserInfo({
          name: profileData.name || '',
          email: profileData.email || '',
          phone: profileData.phone || ''
        });

        const response = await fetchMyBookings();
        setBookings(response.data?.data || response.data || []);
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    
    loadDashboardData();
  }, [navigate]);

  return (
    <div className="dashboard-page container section">
      <div className="dashboard-header">
        <h1>My Account</h1>
        <p>Manage your bookings and profile settings</p>
      </div>

      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar glass-panel">
          <div className="user-profile-summary">
            <div className="avatar">
              <User size={32} />
            </div>
            <h3>{userInfo.name}</h3>
            <p>{userInfo.email}</p>
          </div>
          
          <nav className="dashboard-nav">
            <button 
              className={`nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <Calendar size={18} /> My Bookings
            </button>
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} /> Profile Settings
            </button>
            <button 
              className={`nav-item ${activeTab === 'payments' ? 'active' : ''}`}
              onClick={() => setActiveTab('payments')}
            >
              <CreditCard size={18} /> Payment Methods
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="dashboard-content glass-panel">
          {activeTab === 'bookings' && (
            <div className="tab-pane">
              <h2>My Bookings</h2>
              
              <div className="bookings-list">
                {loading ? (
                  <p>Loading your bookings...</p>
                ) : bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <div className="booking-item" key={booking.id}>
                      <div className="booking-hotel-img">
                        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Hotel" />
                      </div>
                      <div className="booking-details">
                        <h3>Hotel #{booking.hotel_id}</h3>
                        <p className="booking-dates">Check in: {new Date(booking.check_in || booking.check_in_date).toLocaleDateString()} - Check out: {new Date(booking.check_out || booking.check_out_date).toLocaleDateString()}</p>
                        <p className="booking-room">Room #{booking.room_id}</p>
                        <div className={`booking-status ${booking.status || booking.booking_status}`}>
                          {booking.status || booking.booking_status || 'Pending'}
                        </div>
                      </div>
                      <div className="booking-actions">
                        <p className="booking-price">${booking.total_amount || booking.total_price}</p>
                        <button className="btn btn-primary">View Details</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>You have no bookings yet.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="tab-pane">
              <h2>Profile Settings</h2>
              <form className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={userInfo.name} 
                    onChange={e => setUserInfo({ ...userInfo, name: e.target.value })} 
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    value={userInfo.email} 
                    onChange={e => setUserInfo({ ...userInfo, email: e.target.value })} 
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    value={userInfo.phone} 
                    onChange={e => setUserInfo({ ...userInfo, phone: e.target.value })} 
                  />
                </div>
                <button 
                  type="button" 
                  className="btn btn-primary mt-4"
                  onClick={async () => {
                    try {
                      await updateMyProfile({ name: userInfo.name, email: userInfo.email, phone: userInfo.phone });
                      const current = JSON.parse(localStorage.getItem('user_info') || '{}');
                      localStorage.setItem('user_info', JSON.stringify({ ...current, name: userInfo.name, email: userInfo.email, phone: userInfo.phone }));
                      window.dispatchEvent(new Event('storage'));
                      alert('Profile updated successfully!');
                    } catch (err) {
                      alert('Failed to update profile');
                    }
                  }}
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="tab-pane">
              <h2>Payment Methods</h2>
              <p>No saved payment methods yet.</p>
              <button className="btn btn-primary mt-4">Add Payment Method</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

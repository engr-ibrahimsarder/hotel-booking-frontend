import { Link } from 'react-router-dom';
import { Home, Compass, User, LogOut, Bell, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const token = localStorage.getItem('token'); // Simplistic auth check
  const role = localStorage.getItem('role');
  const [notificationCount, setNotificationCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState(() => {
    try {
      const stored = localStorage.getItem('user_info');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.name || parsed.email?.split('@')[0] || '';
      }
    } catch (e) {}
    return '';
  });

  useEffect(() => {
    const handleNewNotification = () => {
      setNotificationCount(prev => prev + 1);
    };

    const handleResize = () => {
      if (window.innerWidth > 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleStorage = () => {
      try {
        const stored = localStorage.getItem('user_info');
        if (stored) {
          const parsed = JSON.parse(stored);
          setUserName(parsed.name || parsed.email?.split('@')[0] || '');
        }
      } catch (e) {}
    };

    window.addEventListener('newNotification', handleNewNotification);
    window.addEventListener('resize', handleResize);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('newNotification', handleNewNotification);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('storage', handleStorage);
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user_info');
    localStorage.removeItem('user_id');
    window.location.reload();
  };

  const clearNotifications = () => {
    setNotificationCount(0);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <Home className="nav-icon" size={26} />
          <span>Luxora</span>
        </Link>

        {/* Mobile Toggle Hamburger Button */}
        <button 
          type="button"
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={28} className="menu-toggle-icon" /> : <Menu size={28} className="menu-toggle-icon" />}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          <Link to="/hotels" className="nav-link" onClick={closeMenu}>Hotels</Link>
          <Link to="/about" className="nav-link" onClick={closeMenu}>About</Link>
          <Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link>
          {token ? (
            <>
              <div className="notification-wrapper" onClick={clearNotifications}>
                <Bell size={18} />
                <span className="notification-text">Notifications</span>
                {notificationCount > 0 && <span className="notification-badge">{notificationCount}</span>}
              </div>
              {role === 'admin' ? (
                <Link to="/admin" className="nav-link" onClick={closeMenu} style={{ fontWeight: 600 }}>
                  {userName || 'Admin Dashboard'}
                </Link>
              ) : role === 'hotel_owner' ? (
                <Link to="/owner-dashboard" className="nav-link" onClick={closeMenu} style={{ fontWeight: 600 }}>
                  {userName || 'Owner Dashboard'}
                </Link>
              ) : (
                <Link to="/dashboard" className="nav-link" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                  <User size={18} /> {userName || 'Dashboard'}
                </Link>
              )}
              <button onClick={handleLogout} className="btn-logout">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="btn-signup" onClick={closeMenu}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

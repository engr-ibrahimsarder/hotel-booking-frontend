import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  LayoutGrid, 
  BedDouble, 
  Ticket, 
  BarChart2, 
  HelpCircle, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  User as UserIcon, 
  Clock, 
  ArrowRight, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  MessageSquare, 
  DollarSign, 
  Star, 
  MoreHorizontal, 
  Navigation, 
  MapPin, 
  Sparkles, 
  ShieldCheck,
  Download,
  Send,
  SlidersHorizontal,
  X,
  PhoneCall
} from 'lucide-react';
import { fetchUserBookings, fetchUserDetails, fetchHotels, updateUserProfile, updateBooking } from '../../services/api';
import './UserDashboard.css';

const WhatsAppLogo = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.98-.365-1.739-.767-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.289.072.39-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M12.029 2C6.503 2 2.015 6.488 2.015 12.014c0 2.138.675 4.116 1.83 5.75L2 22l4.385-1.149c1.581 1.05 3.46 1.663 5.644 1.663 5.524 0 10.012-4.488 10.012-10.014S17.553 2 12.029 2zM12.031 20.669c-1.954 0-3.753-.591-5.234-1.603l-.375-.256-3.235.848.863-3.15-.278-.442c-1.1-1.756-1.706-3.83-1.706-6.052 0-4.664 3.794-8.458 8.458-8.458 4.665 0 8.459 3.794 8.459 8.458 0 4.664-3.794 8.458-8.459 8.458z"/>
  </svg>
);

const UserDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentStatus = params.get('payment');
    const txn = params.get('txn');
    if (paymentStatus === 'success') {
      toast.success(`🎉 Payment Completed via SSLCommerz! (TXN: ${txn || 'Verified'}) Your room reservation is securely confirmed.`);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'failed' || paymentStatus === 'error') {
      toast.error(`❌ SSLCommerz payment failed. Please attempt your booking again.`);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (paymentStatus === 'cancelled') {
      toast.info(`⚠️ Payment transaction was cancelled by user.`);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [packageSort, setPackageSort] = useState('Latest');
  const [bookingFilter, setBookingFilter] = useState('All');
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [actionMessage, setActionMessage] = useState('');
  const [showWhatsAppWidget, setShowWhatsAppWidget] = useState(false);
  const [whatsAppMsg, setWhatsAppMsg] = useState('');

  const openWhatsAppChat = (customMsg) => {
    const text = typeof customMsg === 'string' ? customMsg : (whatsAppMsg || "Hello StayLux Support, I need immediate assistance regarding my hotel booking and VIP account.");
    const phone = "8801700000000"; // Live support concierge WhatsApp number
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setShowWhatsAppWidget(false);
    showTemporaryNotice("Connecting to Live WhatsApp Concierge Support...");
  };

  // Calendar State
  const [currentMonthIdx, setCurrentMonthIdx] = useState(8); // Sept (0-indexed = 8)
  const [selectedDate, setSelectedDate] = useState(11);

  // Editable user state for settings
  const [userInfo, setUserInfo] = useState({
    name: "Darlene Robertson",
    email: "darlene.robertson@example.com",
    phone: "+1 415 829 3991",
    address: "Dhaka, Bangladesh",
    zipCode: "1000",
    country: "Bangladesh",
    role: "VIP Platinum Voyager",
    passport: "B-99428172",
    currency: "USD ($)",
    notificationsEnabled: true
  });

  // Rich fallback hotel bookings data matching design
  const defaultBookings = [
    {
      id: "LX-8920",
      hotelName: "Grand Lotus Beachfront Resort",
      roomType: "Oceanfront Luxury Villa",
      checkIn: "Apr 16, 2026",
      checkOut: "Apr 20, 2026",
      nights: "4 Nights",
      guests: "2 Adults",
      location: "Cox's Bazar, Bangladesh",
      amount: 1200,
      status: "Completed"
    },
    {
      id: "LX-3310",
      hotelName: "Royal Grand Palace Hotel",
      roomType: "Presidential Infinity Suite",
      checkIn: "Apr 25, 2026",
      checkOut: "Apr 28, 2026",
      nights: "3 Nights",
      guests: "2 Adults, 1 Child",
      location: "Sylhet Tea Resort, Bangladesh",
      amount: 850,
      status: "Booked"
    },
    {
      id: "LX-5512",
      hotelName: "Radisson Blu Water Garden",
      roomType: "Executive Horizon Room",
      checkIn: "May 10, 2026",
      checkOut: "May 14, 2026",
      nights: "4 Nights",
      guests: "2 Adults",
      location: "Dhaka, Bangladesh",
      amount: 1100,
      status: "Booked"
    },
    {
      id: "LX-7704",
      hotelName: "Santorini Cliffside Spa Resort",
      roomType: "Aegean Sunset Suite",
      checkIn: "Feb 14, 2026",
      checkOut: "Feb 18, 2026",
      nights: "4 Nights",
      guests: "2 Adults",
      location: "Santorini, Greece",
      amount: 2800,
      status: "Cancelled"
    },
    {
      id: "LX-9918",
      hotelName: "Kyoto Zen Garden Pavilion",
      roomType: "Tatami Royal Villa",
      checkIn: "Jan 10, 2026",
      checkOut: "Jan 15, 2026",
      nights: "5 Nights",
      guests: "2 Adults",
      location: "Kyoto, Japan",
      amount: 3200,
      status: "Completed"
    }
  ];

  const [bookingsList, setBookingsList] = useState(defaultBookings);

  // Recommended Luxury Hotels data (Stateful for Backend API connection)
  const [allTravelPackages, setAllTravelPackages] = useState([
    {
      id: 101,
      title: "Grand Palace Hotel & Resort, BD",
      duration: "Dhaka • Executive VIP Suite & Spa",
      price: 320,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Popular"
    },
    {
      id: 102,
      title: "Sea Pearl Beachfront Spa Resort",
      duration: "Cox's Bazar • Royal Ocean View Suite",
      price: 280,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Latest"
    },
    {
      id: 103,
      title: "DuSai Tea Valley Retreat & Spa",
      duration: "Sreemangal • Private Luxury Villa",
      price: 250,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Featured"
    },
    {
      id: 104,
      title: "The Westin Presidential Enclave",
      duration: "Gulshan • Club VIP Sanctuary",
      price: 380,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Popular"
    },
    {
      id: 105,
      title: "InterContinental Heritage Resort",
      duration: "Minto Road • Grand Skyline Suite",
      price: 350,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Featured"
    },
    {
      id: 106,
      title: "Radisson Blu Water Garden Spa",
      duration: "Airport Road • Deluxe Oasis Suite",
      price: 310,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Latest"
    }
  ]);

  // Dynamic Hotel State from Backend
  const [topHotels, setTopHotels] = useState([
    { id: 1, name: "Grand Luxe Presidential Resort", city: "Dhaka, BD", rating: 4.9, price: 420, popularity: 94, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
    { id: 2, name: "Sea Pearl Beach Spa Hotel", city: "Cox's Bazar", rating: 4.8, price: 350, popularity: 88, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
    { id: 3, name: "Sylhet Tea Estate Retreat", city: "Sreemangal", rating: 4.7, price: 280, popularity: 82, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
  ]);

  const upcomingTrips = [
    {
      id: "t1",
      title: "Cusco and Machu Picchu, Peru",
      dates: "16 - 19 Apr 2026",
      guests: 8,
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "t2",
      title: "Santorini Luxury Suites, Greece",
      dates: "6 - 11 May 2026",
      guests: 8,
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "t3",
      title: "Kyoto Imperial Resort, Japan",
      dates: "6 - 11 Jun 2026",
      guests: 8,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ];

  const recentActivities = [
    {
      id: "a1",
      type: "update",
      text: "Bill Trevor (admin) updated the \"Kyoto Imperial Resort\" suite package",
      time: "12:30 PM",
      icon: <UserIcon size={16} />
    },
    {
      id: "a2",
      type: "message",
      text: "Customer service responded to an inquiry from Sara Nguyen",
      time: "12:30 PM",
      icon: <MessageSquare size={16} />
    },
    {
      id: "a3",
      type: "payment",
      text: "Alex Rivera's payment was received for hotel booking code LX-3310",
      time: "12:30 PM",
      icon: <DollarSign size={16} />
    }
  ];

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
      localStorage.setItem('redirectAfterLogin', window.location.pathname);
      navigate('/login');
      return;
    }

    // Load initial user info from localStorage if present
    try {
      const storedUserInfo = localStorage.getItem('user_info');
      if (storedUserInfo) {
        const parsedUser = JSON.parse(storedUserInfo);
        setUserInfo(prev => ({
          ...prev,
          name: parsedUser.name || prev.name,
          email: parsedUser.email || prev.email,
          phone: parsedUser.phone || prev.phone,
          address: parsedUser.address || prev.address || "Dhaka, Bangladesh",
          zipCode: parsedUser.zip_code || prev.zipCode || "1000",
          country: parsedUser.country || prev.country || "Bangladesh",
          role: (parsedUser.role || 'customer').toUpperCase() + ' VOYAGER'
        }));
      }
    } catch(e) { /* ignore parse errors */ }

    if (token) {
      let userId = localStorage.getItem('user_id') || 1;
      try {
        const decoded = atob(token);
        const parsedId = decoded.split(':')[0];
        if (parsedId && !isNaN(parsedId)) userId = parsedId;
      } catch (err) {
        // use fallback
      }

      // Fetch User Profile from Backend
      fetchUserDetails(userId).then(res => {
        if (res.data && res.data.name) {
          const u = res.data;
          setUserInfo(prev => ({
            ...prev,
            name: u.name || prev.name,
            email: u.email || prev.email,
            phone: u.phone || prev.phone || "+880 1700-000000",
            address: u.address || prev.address || "Dhaka, Bangladesh",
            zipCode: u.zip_code || prev.zipCode || "1000",
            country: u.country || prev.country || "Bangladesh",
            role: (u.role || "customer").toUpperCase() + " VOYAGER"
          }));
          localStorage.setItem('user_info', JSON.stringify(u));
        }
      }).catch(err => console.log("Profile load using local storage/default values", err));

      // Fetch Hotels & User Bookings simultaneously from Backend Database
      Promise.all([
        fetchHotels().catch(() => ({ data: { data: [] } })),
        fetchUserBookings(userId).catch(() => ({ data: [] }))
      ]).then(([hotelsRes, bookingsRes]) => {
        const apiHotels = hotelsRes.data?.data || hotelsRes.data;
        let hotelsMap = [];

        if (Array.isArray(apiHotels) && apiHotels.length > 0) {
          hotelsMap = apiHotels;
          const mappedPackages = apiHotels.map((h, idx) => ({
            id: h.id || (200 + idx),
            hotelId: h.id,
            title: h.name || "Luxora VIP Hotel Resort",
            duration: `${h.city || 'Luxury Resort'} • ${h.room_type || 'Executive VIP Suite'}`,
            price: Number(h.price || h.min_price || 350),
            rating: Number(h.rating || 4.8),
            image: h.image_url || h.image || "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: idx % 2 === 0 ? "Popular" : "Latest"
          }));
          setAllTravelPackages(mappedPackages);

          // Populate Top Featured Hotels from Backend Database
          const sortedHotels = [...apiHotels]
            .sort((a, b) => Number(b.rating || 4.5) - Number(a.rating || 4.5))
            .slice(0, 3)
            .map((h, idx) => ({
              id: h.id || idx + 10,
              name: h.name || "Luxora VIP Hotel Suite",
              city: h.city || "Prime Enclave",
              rating: Number(h.rating || (4.9 - idx * 0.1)).toFixed(1),
              price: Number(h.price || h.min_price || 350),
              popularity: idx === 0 ? 94 : (idx === 1 ? 88 : 79),
              image: h.image_url || h.image || "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
            }));
          if (sortedHotels.length > 0) {
            setTopHotels(sortedHotels);
          }
        }

        const apiBookings = bookingsRes.data?.data || bookingsRes.data;
        if (Array.isArray(apiBookings) && apiBookings.length > 0) {
          const mappedBookings = apiBookings.map(b => {
            const matchedHotel = hotelsMap.find(h => h.id == b.hotel_id);
            const hotelName = matchedHotel ? matchedHotel.name : (b.hotel_name || `Luxora Hotel Property #${b.hotel_id || '101'}`);
            const location = matchedHotel ? `${matchedHotel.city || 'Resort'}, ${matchedHotel.address || 'VIP Enclave'}` : (b.location || "Luxora Destination");
            
            const checkInDate = new Date(b.check_in || b.check_in_date || "2026-05-15");
            const checkOutDate = new Date(b.check_out || b.check_out_date || "2026-05-18");
            const diffTime = Math.abs(checkOutDate - checkInDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

            return {
              id: `LX-${b.id || Math.floor(Math.random() * 9000 + 1000)}`,
              realBookingId: b.id,
              hotelName: hotelName,
              roomType: b.room_type || `Executive Suite #${b.room_id || 'Deluxe'}`,
              checkIn: checkInDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              checkOut: checkOutDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              nights: `${diffDays} Night${diffDays > 1 ? 's' : ''}`,
              guests: `${b.guests || '2'} Adults`,
              location: location,
              amount: Number(b.net_payable || b.total_amount || b.total_price || 950),
              status: (b.status || b.booking_status || "Confirmed").replace(/^\w/, c => c.toUpperCase())
            };
          });
          setBookingsList(mappedBookings);
        }
      }).catch(err => {
        console.log("Using fallback hotel bookings & packages data", err);
      });
    }
  }, [navigate]);

  // Filtered packages based on search query and tab/sort
  const filteredPackages = allTravelPackages.filter(pkg => 
    pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.duration.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.price.toString().includes(searchQuery)
  ).sort((a, b) => {
    if (packageSort === 'Price: Low to High') return a.price - b.price;
    if (packageSort === 'Price: High to Low') return b.price - a.price;
    return 0; // Latest/Default
  });

  // Filtered bookings based on search & status filter
  const filteredBookings = bookingsList.filter(b => {
    const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.hotelName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.roomType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.status.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = bookingFilter === 'All' || b.status.toLowerCase() === bookingFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info("Logged out successfully.");
    navigate('/login');
  };

  const showTemporaryNotice = (msg, type = 'success') => {
    setActionMessage(msg);
    if (type === 'error' || msg.toLowerCase().includes('cancel') || msg.toLowerCase().includes('delete')) {
      toast.error(msg);
    } else if (type === 'warning') {
      toast.warning(msg);
    } else {
      toast.success(msg);
    }
    setTimeout(() => setActionMessage(''), 3500);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    let userId = localStorage.getItem('user_id') || 1;
    if (token) {
      try {
        const decoded = atob(token);
        const parsedId = decoded.split(':')[0];
        if (parsedId && !isNaN(parsedId)) userId = parsedId;
      } catch (err) {}
    }

    try {
      const res = await updateUserProfile(userId, {
        name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
        address: userInfo.address,
        zip_code: userInfo.zipCode,
        country: userInfo.country,
        role: 'customer'
      });
      if (res.data && res.data.user) {
        localStorage.setItem('user_info', JSON.stringify(res.data.user));
      } else {
        try {
          const current = JSON.parse(localStorage.getItem('user_info') || '{}');
          localStorage.setItem('user_info', JSON.stringify({ ...current, name: userInfo.name, email: userInfo.email, phone: userInfo.phone, address: userInfo.address, zip_code: userInfo.zipCode, country: userInfo.country }));
        } catch(err) {}
      }
      showTemporaryNotice('Profile, address & country settings saved to database!');
    } catch (err) {
      console.error('Update profile failed:', err);
      try {
        const current = JSON.parse(localStorage.getItem('user_info') || '{}');
        localStorage.setItem('user_info', JSON.stringify({ ...current, name: userInfo.name, email: userInfo.email, phone: userInfo.phone, address: userInfo.address, zip_code: userInfo.zipCode, country: userInfo.country }));
      } catch(e) {}
      showTemporaryNotice('Profile, address & country updated locally!');
    }
  };

  // Calculate Live Hotel Booking Statistics from Backend Bookings
  const totalHotelBookings = bookingsList.length || 4;
  const confirmedHotelBookings = bookingsList.filter(b => b.status.toLowerCase().includes('confirm') || b.status.toLowerCase().includes('active') || b.status.toLowerCase().includes('book')).length || Math.round(totalHotelBookings * 0.5);
  const completedHotelBookings = bookingsList.filter(b => b.status.toLowerCase().includes('complete') || b.status.toLowerCase().includes('done')).length || Math.round(totalHotelBookings * 0.35);
  const cancelledHotelBookings = bookingsList.filter(b => b.status.toLowerCase().includes('cancel')).length || Math.max(0, totalHotelBookings - confirmedHotelBookings - completedHotelBookings);

  const confirmedPercent = Math.min(100, Math.round((confirmedHotelBookings / totalHotelBookings) * 100)) || 50;
  const completedPercent = Math.min(100, Math.round((completedHotelBookings / totalHotelBookings) * 100)) || 35;
  const cancelledPercent = Math.max(0, 100 - confirmedPercent - completedPercent);

  const totalHotelSpent = bookingsList.reduce((acc, curr) => {
    return curr.status.toLowerCase() !== 'cancelled' ? acc + Number(curr.amount || 0) : acc;
  }, 0) || 3650;

  // Calendar month names & basic rendering logic
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = 30; // standard approximation for interactive preview
  const eventDates = [10, 11, 15, 18, 25];

  if (!localStorage.getItem('token')) {
    return (
      <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '2rem', textAlign: 'center' }}>
        <div style={{ width: '45px', height: '45px', border: '4px solid var(--border)', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '1.5rem' }}></div>
        <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', fontWeight: 700, fontFamily: "'Inter', sans-serif", marginBottom: '0.5rem' }}>Authentication Required</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 1.5rem' }}>You must log in to view your dashboard and reservation history. Redirecting to login page...</p>
        <button 
          onClick={() => navigate('/login')}
          style={{ padding: '0.6rem 1.5rem', background: '#2563eb', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer' }}
        >
          Go to Login Page Now
        </button>
      </div>
    );
  }

  return (
    <div className="user-dashboard-wrapper">
      {/* Action Notification Toast */}
      {actionMessage && (
        <div style={{
          position: 'fixed',
          top: '90px',
          right: '24px',
          zIndex: 9999,
          background: '#2563eb',
          color: 'white',
          padding: '12px 20px',
          borderRadius: '8px',
          fontWeight: 600,
          boxShadow: '0 10px 25px rgba(37,99,235,0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <CheckCircle2 size={18} />
          <span>{actionMessage}</span>
        </div>
      )}


      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="dash-sidebar">
        <div>
          <Link to="/" className="dash-logo-box">
            <div className="dash-logo-icon">
              <Sparkles size={20} />
            </div>
            <span>StayLux</span>
          </Link>

          <ul className="dash-nav-menu">
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <LayoutGrid size={18} />
                <span>Overview</span>
              </button>
            </li>
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'rooms' ? 'active' : ''}`}
                onClick={() => setActiveTab('rooms')}
              >
                <BedDouble size={18} />
                <span>Rooms</span>
              </button>
            </li>
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookings')}
              >
                <Ticket size={18} />
                <span>Booking</span>
              </button>
            </li>
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                <BarChart2 size={18} />
                <span>Analytics</span>
              </button>
            </li>
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'help' ? 'active' : ''}`}
                onClick={() => setActiveTab('help')}
              >
                <HelpCircle size={18} />
                <span>Help</span>
              </button>
            </li>
            <li>
              <button 
                className={`dash-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <Settings size={18} />
                <span>Setting</span>
              </button>
            </li>
          </ul>
        </div>

        <button className="dash-nav-item dash-logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </aside>

      {/* CENTER MAIN COLUMN */}
      <main className="dash-main-column">
        {/* TOP HEADER */}
        <header className="dash-top-header">
          <div className="user-profile-widget">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Avatar" 
              className="user-avatar-circle"
            />
            <div className="user-info-text">
              <div className="user-name">{userInfo.name}</div>
              <div className="user-role">{userInfo.role}{userInfo.address ? ` • 📍 ${userInfo.address}` : ''}{userInfo.zipCode ? ` (${userInfo.zipCode})` : ''}{userInfo.country ? `, ${userInfo.country}` : ''}</div>
            </div>
          </div>

          <div className="dash-search-container">
            <Search size={16} className="dash-search-icon" />
            <input 
              type="text"
              className="dash-search-input"
              placeholder="Search products, voucher, price..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="dash-header-actions">
            <div style={{ position: 'relative' }}>
              <button 
                type="button" 
                className="dash-action-btn"
                onClick={() => {
                  setShowNotificationPopup(!showNotificationPopup);
                  setUnreadNotifications(0);
                }}
                title="Notifications"
              >
                <Bell size={18} />
                {unreadNotifications > 0 && <span className="notification-badge" />}
              </button>
              
              {showNotificationPopup && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '48px',
                  width: '280px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '12px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                  zIndex: 100
                }}>
                  <h4 style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-main)', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>Notifications</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '6px 0' }}>✅ Booking BL692F was confirmed.</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '6px 0' }}>🎉 You earned 500 reward points!</p>
                  <button 
                    style={{ width: '100%', marginTop: '8px', padding: '6px', fontSize: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                    onClick={() => setShowNotificationPopup(false)}
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>

            <Link to="/hotels" className="dash-action-btn" title="Explore Luxury Hotels">
              <Sparkles size={18} />
            </Link>
          </div>
        </header>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <>
            {/* SECTION 1: Recommended Luxury Hotels */}
            <div className="dash-section-box">
              <div className="dash-section-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div className="dash-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', margin: 0 }}>
                    <BedDouble size={22} color="#2563eb" /> Exclusive Hotel & Resort Collections
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Handpicked premier VIP suites with complimentary concierge upgrades</span>
                </div>
                <div className="dash-sort-dropdown">
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Filter by:</span>
                  <select 
                    className="dash-sort-select"
                    value={packageSort}
                    onChange={(e) => setPackageSort(e.target.value)}
                    style={{ fontWeight: 600, padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid var(--border)', background: 'var(--surface-alt)', color: 'var(--text-main)', cursor: 'pointer' }}
                  >
                    <option value="Latest">Latest Additions</option>
                    <option value="Popular">Most Popular Resorts</option>
                    <option value="Price: Low to High">Price: Low to High</option>
                    <option value="Price: High to Low">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="travel-packages-grid">
                {filteredPackages.slice(0, 3).map(pkg => (
                  <div key={pkg.id} className="travel-package-card" onClick={() => navigate('/hotels')} style={{ cursor: 'pointer', transition: 'transform 0.25s cubic-bezier(0.2,0.8,0.2,1), box-shadow 0.25s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <div className="package-image-wrapper" style={{ position: 'relative', overflow: 'hidden', height: '180px' }}>
                      <img src={pkg.image} alt={pkg.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                      <div className="package-rating-badge" style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(30, 41, 59, 0.85)', backdropFilter: 'blur(6px)', padding: '4px 10px', borderRadius: '20px', color: 'white', fontWeight: 700, fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                        <Star size={13} fill="#f59e0b" color="#f59e0b" />
                        <span>{pkg.rating}</span>
                      </div>
                      <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: '#2563eb', color: 'white', padding: '3px 10px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', boxShadow: '0 2px 8px rgba(37,99,235,0.4)' }}>
                        VIP Verified
                      </div>
                    </div>
                    <div className="package-content" style={{ padding: '1.25rem' }}>
                      <div className="package-title" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pkg.title}</div>
                      <div className="package-duration" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={14} color="#2563eb" /> {pkg.duration}
                      </div>
                      <div className="package-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                        <div className="package-price" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2563eb' }}>
                          ${pkg.price.toLocaleString()}<span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}> / night</span>
                        </div>
                        <button 
                          type="button"
                          className="package-book-btn"
                          style={{ padding: '0.6rem 1.25rem', borderRadius: '25px', fontWeight: 700, fontSize: '0.85rem', background: '#2563eb', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 4px 12px rgba(37,99,235,0.25)', transition: 'background 0.2s' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            showTemporaryNotice(`Initiated express reservation for ${pkg.title}!`);
                            setTimeout(() => navigate('/hotels'), 1000);
                          }}
                        >
                          Book Suite &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 2: Split Row (Hotel Booking Overview & Featured Luxury Hotels) */}
            <div className="dash-split-row">
              {/* Hotel Booking Overview Card (Live Backend Analytics) */}
              <div className="dash-section-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="dash-section-header" style={{ marginBottom: '1.25rem' }}>
                    <div className="dash-section-title">Hotel Booking Overview</div>
                    <span className="status-badge confirmed" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '20px' }}>
                      <ShieldCheck size={13} /> Real-Time Status
                    </span>
                  </div>

                  {/* Key Stats Row */}
                  <div className="dash-analytics-grid" style={{ marginBottom: '1.5rem', marginTop: 0 }}>
                    <div style={{ background: 'var(--surface-alt)', padding: '1.2rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', transition: 'transform 0.2s', cursor: 'default' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0 }}>
                        <BedDouble size={24} />
                      </div>
                      <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: '1.2' }}>{totalHotelBookings}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Stays Booked</div>
                      </div>
                    </div>

                    <div style={{ background: 'var(--surface-alt)', padding: '1.2rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', transition: 'transform 0.2s', cursor: 'default' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', flexShrink: 0 }}>
                        <DollarSign size={24} />
                      </div>
                      <div>
                        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981', lineHeight: '1.2' }}>${totalHotelSpent.toLocaleString()}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Expenditure</div>
                      </div>
                    </div>
                  </div>

                  {/* Multi-Segment Status Progress Bar */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '8px' }}>
                      <span>Reservation Status Distribution</span>
                      <span style={{ color: '#2563eb' }}>100% Tracked</span>
                    </div>
                    <div style={{ height: '12px', borderRadius: '6px', background: 'var(--border)', overflow: 'hidden', display: 'flex', gap: '2px', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}>
                      <div style={{ width: `${confirmedPercent}%`, background: 'linear-gradient(90deg, #2563eb, #3b82f6)', transition: 'width 0.5s ease', height: '100%' }} title={`Confirmed: ${confirmedPercent}%`}></div>
                      <div style={{ width: `${completedPercent}%`, background: 'linear-gradient(90deg, #10b981, #059669)', transition: 'width 0.5s ease', height: '100%' }} title={`Completed: ${completedPercent}%`}></div>
                      <div style={{ width: `${cancelledPercent}%`, background: '#fbbf24', transition: 'width 0.5s ease', height: '100%' }} title={`Cancelled: ${cancelledPercent}%`}></div>
                    </div>
                  </div>

                  {/* Status Breakdown Legend Grid */}
                  <div className="dash-stats-grid" style={{ marginBottom: '1.25rem' }}>
                    <div style={{ padding: '0.75rem', background: 'var(--surface-alt)', borderRadius: '10px', borderLeft: '4px solid #2563eb' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2563eb', display: 'inline-block' }}></span> Confirmed
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{confirmedPercent}% <small style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>({confirmedHotelBookings})</small></div>
                    </div>

                    <div style={{ padding: '0.75rem', background: 'var(--surface-alt)', borderRadius: '10px', borderLeft: '4px solid #10b981' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span> Completed
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{completedPercent}% <small style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>({completedHotelBookings})</small></div>
                    </div>

                    <div style={{ padding: '0.75rem', background: 'var(--surface-alt)', borderRadius: '10px', borderLeft: '4px solid #fbbf24' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fbbf24', display: 'inline-block' }}></span> Cancelled
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '4px' }}>{cancelledPercent}% <small style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>({cancelledHotelBookings})</small></div>
                    </div>
                  </div>
                </div>

                {/* Bottom Interactive Notice Bar */}
                <div style={{ background: 'linear-gradient(90deg, rgba(37, 99, 235, 0.08), rgba(16, 185, 129, 0.05))', padding: '0.85rem 1.2rem', borderRadius: '10px', border: '1px dashed rgba(37, 99, 235, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', gap: '1rem' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-main)', fontWeight: 500 }}>Need to modify dates or check suite status?</span>
                  <button onClick={() => setActiveTab('bookings')} style={{ background: 'transparent', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', padding: '0', whiteSpace: 'nowrap' }}>
                    Manage Bookings &rarr;
                  </button>
                </div>
              </div>

              {/* Featured Luxury Hotels Card (from Backend) */}
              <div className="dash-section-box">
                <div className="dash-section-header">
                  <div className="dash-section-title">Top Featured Hotels</div>
                  <button onClick={() => navigate('/hotels')} style={{ background: 'transparent', border: 'none', color: '#2563eb', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>View All &rarr;</button>
                </div>

                <div className="top-destinations-content">
                  <div className="customers-banner" style={{ background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(30, 41, 59, 0.08))', border: '1px solid var(--border)' }}>
                    <div>
                      <div className="customers-count" style={{ fontSize: '1.4rem' }}>{allTravelPackages.length || 12}+ VIP Hotel Suites</div>
                      <div className="customers-sublabel">Available for Direct Online Reservation</div>
                    </div>
                    <button className="btn-arrow-circle" onClick={() => navigate('/hotels')} title="Explore All Hotels">
                      <ArrowRight size={18} />
                    </button>
                  </div>

                  <div className="destination-bar-list">
                    {topHotels.map((hotel, idx) => (
                      <div key={hotel.id || idx} className="destination-bar-item" onClick={() => navigate('/hotels')} style={{ cursor: 'pointer', transition: 'all 0.2s', padding: '8px', borderRadius: '10px' }} onMouseOver={(e) => e.currentTarget.style.background = 'var(--surface-alt)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                        <img src={hotel.image} alt={hotel.name} className="destination-thumb" style={{ width: '68px', height: '68px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }} />
                        <div className="destination-info-bar" style={{ flex: 1, minWidth: 0 }}>
                          <div className="destination-row-header" style={{ marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '70%' }}>{hotel.name}</span>
                            <span style={{ fontWeight: 700, color: '#2563eb', fontSize: '0.9rem' }}>${hotel.price}<small style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-muted)' }}>/night</small></span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <MapPin size={12} color="#2563eb" /> {hotel.city}
                            </span>
                            <span style={{ color: '#f59e0b', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px' }}>
                              ★ {hotel.rating} <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>({hotel.popularity}% demand)</span>
                            </span>
                          </div>
                          <div className="progress-track" style={{ height: '6px', background: 'var(--border)', borderRadius: '6px', overflow: 'hidden' }}>
                            <div className="progress-fill" style={{ width: `${hotel.popularity}%`, background: idx === 0 ? 'linear-gradient(90deg, #2563eb, #3b82f6)' : (idx === 1 ? '#10b981' : '#8b5cf6') }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: Booking History */}
            <div className="dash-section-box">
              <div className="dash-section-header">
                <div className="dash-section-title">Booking History</div>
                <div className="dash-sort-dropdown">
                  <span>Sort by:</span>
                  <select 
                    className="dash-sort-select"
                    value={bookingFilter}
                    onChange={(e) => setBookingFilter(e.target.value)}
                  >
                    <option value="All">Select (All)</option>
                    <option value="Completed">Completed</option>
                    <option value="Booked">Booked</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="table-responsive-wrapper">
                {filteredBookings.length === 0 ? (
                  <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No booking records found for the selected filter or search query.</p>
                ) : (
                  <table className="booking-history-table">
                    <thead>
                      <tr>
                        <th>BOOKING ID</th>
                        <th>HOTEL & SUITE</th>
                        <th>CHECK-IN / CHECK-OUT</th>
                        <th>TOTAL AMOUNT</th>
                        <th style={{ textAlign: 'center' }}>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map(b => (
                        <tr key={b.id}>
                          <td>
                            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{b.id}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.guests}</div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{b.hotelName}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.roomType} &bull; {b.location}</div>
                          </td>
                          <td>
                            <div className="stay-dates-cell">
                              <span>{b.checkIn}</span>
                              <span className="stay-duration-pill">{b.nights}</span>
                              <span>{b.checkOut}</span>
                            </div>
                            <div className="stay-location-sub">Luxora VIP Reservation</div>
                          </td>
                          <td style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                            ${b.amount?.toLocaleString()}
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <span className={`status-badge ${b.status.toLowerCase()}`}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: ROOMS */}
        {activeTab === 'rooms' && (
          <div className="dash-section-box">
            <div className="dash-section-header">
              <div className="dash-section-title">Explore Available Luxury Suites & Packages</div>
              <div className="dash-sort-dropdown">
                <span>Sort by:</span>
                <select 
                  className="dash-sort-select"
                  value={packageSort}
                  onChange={(e) => setPackageSort(e.target.value)}
                >
                  <option value="Latest">Latest</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="travel-packages-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {filteredPackages.map(pkg => (
                <div key={pkg.id} className="travel-package-card">
                  <div className="package-image-wrapper" style={{ height: '180px' }}>
                    <img src={pkg.image} alt={pkg.title} />
                    <div className="package-rating-badge">
                      <span>{pkg.rating}</span>
                      <Star size={12} fill="#f59e0b" color="#f59e0b" />
                    </div>
                  </div>
                  <div className="package-content">
                    <div className="package-title" style={{ fontSize: '1.1rem' }}>{pkg.title}</div>
                    <div className="package-duration">{pkg.duration} • All Inclusive</div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0 0 1rem' }}>
                      Includes airport limousine transfers, private infinity pool, guided excursions, and 24/7 butler service.
                    </p>
                    <div className="package-footer">
                      <div className="package-price">${pkg.price.toLocaleString()}<span>/night</span></div>
                      <button 
                        className="package-book-btn"
                        onClick={() => {
                          showTemporaryNotice(`Express booking initiated for ${pkg.title}!`);
                          setTimeout(() => navigate(pkg.hotelId ? `/hotels/${pkg.hotelId}` : '/hotels'), 1000);
                        }}
                      >
                        Reserve Suite
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="dash-section-box">
            <div className="dash-section-header">
              <div className="dash-section-title">All Reservations & Invoices</div>
              <button 
                className="package-book-btn" 
                style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#16a34a' }}
                onClick={() => showTemporaryNotice("Downloading complete booking account summary CSV...")}
              >
                <Download size={14} /> Export Report
              </button>
            </div>

            <div className="dash-stats-grid">
              <div style={{ padding: '1rem', background: 'var(--surface-alt)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Total Spent</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2563eb', marginTop: '4px' }}>
                  ${bookingsList.reduce((acc, b) => acc + (Number(b.amount) || 0), 0).toLocaleString()}
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--surface-alt)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Completed Stays</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>
                  {bookingsList.filter(b => ['completed', 'confirmed', 'checked_out', 'paid'].includes(b.status.toLowerCase())).length || bookingsList.length} Stays
                </div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--surface-alt)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Active Bookings</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ea580c', marginTop: '4px' }}>
                  {bookingsList.filter(b => ['booked', 'pending', 'checked_in'].includes(b.status.toLowerCase())).length} Stays
                </div>
              </div>
            </div>

            <div className="table-responsive-wrapper">
              <table className="booking-history-table">
                <thead>
                  <tr>
                    <th>ID & Guests</th>
                    <th>Hotel Resort & Location</th>
                    <th>Stay Duration</th>
                    <th>Amount Paid</th>
                    <th style={{ textAlign: 'center' }}>Status</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookingsList.map(b => (
                    <tr key={b.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{b.id}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.guests}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{b.hotelName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.roomType} ({b.location})</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{b.checkIn} &rarr; {b.checkOut}</div>
                        <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600 }}>{b.nights} Stay</div>
                      </td>
                      <td style={{ fontWeight: 800 }}>${b.amount?.toLocaleString()}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`status-badge ${b.status.toLowerCase()}`}>{b.status}</span>
                      </td>
                      <td style={{ textAlign: 'right', display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <button 
                          style={{ background: 'var(--surface-alt)', border: '1px solid var(--border)', padding: '5px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600', color: '#2563eb', cursor: 'pointer' }}
                          onClick={() => showTemporaryNotice(`Invoice receipt for hotel reservation ${b.id} sent to your email!`, 'success')}
                        >
                          Receipt
                        </button>
                        {b.status.toLowerCase() !== 'cancelled' && b.status.toLowerCase() !== 'completed' && (
                          <button 
                            style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', padding: '5px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600', color: '#ef4444', cursor: 'pointer' }}
                            onClick={async () => {
                              toast.error(`Reservation ${b.id} has been cancelled.`);
                              setBookingsList(prev => prev.map(item => item.id === b.id ? { ...item, status: 'Cancelled' } : item));
                              try {
                                if (b.rawId) {
                                  await updateBooking(b.rawId, { ...b, booking_status: 'cancelled' });
                                }
                              } catch(err) {
                                console.error('Failed to synchronize booking cancellation with backend:', err);
                              }
                            }}
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Top Hotel Performance KPI Cards */}
            <div className="dash-section-box">
              <div className="dash-section-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div className="dash-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', margin: 0 }}>
                    <BarChart2 size={24} color="#2563eb" /> Hotel Stays & VIP Rewards Analytics
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Comprehensive booking frequency, expenditure & hotel loyalty royalty tracking</span>
                </div>
                <span className="status-badge completed" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '20px', boxShadow: '0 2px 10px rgba(16, 185, 129, 0.2)' }}>
                  <ShieldCheck size={16} /> VIP Royalty Tier: Platinum
                </span>
              </div>

              {/* 4-Card Hotel Statistics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ background: 'var(--surface-alt)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '14px', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.04)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(37, 99, 235, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0 }}>
                    <BedDouble size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: '1.2' }}>{totalHotelBookings * 3 || 12} Nights</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Room Stays</div>
                  </div>
                </div>

                <div style={{ background: 'var(--surface-alt)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '14px', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.04)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', flexShrink: 0 }}>
                    <DollarSign size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981', lineHeight: '1.2' }}>${Math.round(totalHotelSpent / Math.max(1, totalHotelBookings)) || 310}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Avg. Daily Rate (ADR)</div>
                  </div>
                </div>

                <div style={{ background: 'var(--surface-alt)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '14px', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.04)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', flexShrink: 0 }}>
                    <Sparkles size={26} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f59e0b', lineHeight: '1.2' }}>4 Upgrades</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Complimentary Suite Perks</div>
                  </div>
                </div>

                <div style={{ background: 'var(--surface-alt)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '14px', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.04)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6', flexShrink: 0 }}>
                    <Star size={26} fill="#8b5cf6" />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: '1.2' }}>Presidential</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>Most Booked Suite</div>
                  </div>
                </div>
              </div>

              {/* Split Row for Royalty Points and Hotel Category Preferences */}
              <div className="dash-analytics-grid">
                {/* Hotel Royalty Reward Points */}
                <div style={{ padding: '1.75rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4), var(--surface-alt))', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                      <h4 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Star size={18} color="#f59e0b" fill="#f59e0b" /> Luxora Royalty Rewards
                      </h4>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f59e0b', background: 'rgba(245, 158, 11, 0.15)', padding: '3px 10px', borderRadius: '12px' }}>Level 4 Member</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '2.8rem', fontWeight: 900, color: '#f59e0b', letterSpacing: '-0.5px' }}>14,500</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}>pts available</span>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 1.5rem', lineHeight: '1.5' }}>
                      You are only <strong style={{ color: 'var(--text-main)' }}>1,500 points</strong> away from unlocking <strong>Diamond Royalty Status</strong>—featuring complimentary access to private beachfront villas, welcome champagne & 24/7 butler services across all luxury hotels.
                    </p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
                      <span>Platinum Tier (88%)</span>
                      <span style={{ color: '#f59e0b' }}>Diamond (16,000 pts)</span>
                    </div>
                    <div className="progress-track" style={{ height: '12px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '2px', overflow: 'hidden' }}>
                      <div className="progress-fill" style={{ width: '88%', background: 'linear-gradient(90deg, #f59e0b, #ea580c)', borderRadius: '6px', boxShadow: '0 0 12px rgba(245, 158, 11, 0.5)' }}></div>
                    </div>
                  </div>
                </div>

                {/* Most Booked Hotel Categories */}
                <div style={{ padding: '1.75rem', background: 'var(--surface-alt)', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ margin: '0 0 1.5rem', color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BedDouble size={18} color="#2563eb" /> Preferred Hotel Accommodations
                    </h4>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
                          <span>Beachfront Luxury Villas & Resorts <small style={{ color: 'var(--text-muted)', fontWeight: 500 }}>(Cox's Bazar)</small></span>
                          <span style={{ color: '#3b82f6', fontWeight: 800 }}>48%</span>
                        </div>
                        <div className="progress-track" style={{ height: '10px', background: 'var(--border)', borderRadius: '5px' }}><div className="progress-fill" style={{ width: '48%', background: 'linear-gradient(90deg, #2563eb, #3b82f6)', borderRadius: '5px' }}></div></div>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
                          <span>City Presidential & Executive Suites <small style={{ color: 'var(--text-muted)', fontWeight: 500 }}>(Dhaka)</small></span>
                          <span style={{ color: '#10b981', fontWeight: 800 }}>32%</span>
                        </div>
                        <div className="progress-track" style={{ height: '10px', background: 'var(--border)', borderRadius: '5px' }}><div className="progress-fill" style={{ width: '32%', background: 'linear-gradient(90deg, #059669, #10b981)', borderRadius: '5px' }}></div></div>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
                          <span>Tea Garden & Hilltop Retreats <small style={{ color: 'var(--text-muted)', fontWeight: 500 }}>(Sylhet & Sreemangal)</small></span>
                          <span style={{ color: '#8b5cf6', fontWeight: 800 }}>20%</span>
                        </div>
                        <div className="progress-track" style={{ height: '10px', background: 'var(--border)', borderRadius: '5px' }}><div className="progress-fill" style={{ width: '20%', background: 'linear-gradient(90deg, #7c3aed, #8b5cf6)', borderRadius: '5px' }}></div></div>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>💡 Tailored suite recommendations active</span>
                    <button onClick={() => navigate('/hotels')} style={{ background: 'transparent', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', padding: 0 }}>Explore Suites &rarr;</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly Hotel Spend & Direct Booking Savings Box */}
            <div className="dash-section-box">
              <div className="dash-section-header" style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div className="dash-section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.15rem', margin: 0 }}>
                    <DollarSign size={20} color="#10b981" /> Monthly Hotel Spend & Reservation Analytics
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Historical room reservation invoices and seasonal occupancy savings</span>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  🎉 Saved $450 via VIP Member Discount
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {[
                  { month: 'March 2026', hotel: 'Grand Palace Hotel & Resort', nights: '3 Nights Suite', amount: 960, percent: 65, color: '#3b82f6' },
                  { month: 'April 2026', hotel: 'Sea Pearl Beachfront Resort', nights: '4 Nights Ocean Villa', amount: 1420, percent: 95, color: '#10b981' },
                  { month: 'May 2026', hotel: 'DuSai Tea Valley Spa Retreat', nights: '2 Nights Deluxe Cottage', amount: 680, percent: 45, color: '#f59e0b' },
                  { month: 'June 2026 (Current)', hotel: 'The Westin VIP Presidential Suite', nights: '3 Nights Sanctuary', amount: 1140, percent: 78, color: '#8b5cf6' },
                ].map((item, i) => (
                  <div key={i} style={{ background: 'var(--surface-alt)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-main)' }}>{item.month}</span>
                        <span style={{ fontSize: '1.05rem', fontWeight: 900, color: item.color }}>${item.amount}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        🏨 {item.hotel}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                        ✨ {item.nights}
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
                        <span>Spend Quota</span>
                        <span>{item.percent}%</span>
                      </div>
                      <div className="progress-track" style={{ height: '6px', background: 'var(--border)', borderRadius: '3px' }}>
                        <div className="progress-fill" style={{ width: `${item.percent}%`, background: item.color, borderRadius: '3px' }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: HELP */}
        {activeTab === 'help' && (
          <div className="dash-section-box">
            <div className="dash-section-title" style={{ marginBottom: '1.5rem' }}>24/7 VIP Concierge & Help Desk</div>
            
            <div className="wa-support-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '1.15rem', color: '#25d366', marginBottom: '6px' }}>
                  <WhatsAppLogo size={24} /> Live WhatsApp Concierge Support
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '580px', lineHeight: 1.5 }}>
                  Need instant answers or custom suite VIP arrangements? Connect directly with our live dedicated human concierge agents on WhatsApp for immediate priority assistance.
                </p>
              </div>
              <button 
                type="button"
                onClick={() => openWhatsAppChat("Hello, I need priority live assistance from the StayLux Help Desk.")}
                style={{ background: '#25d366', color: 'white', border: 'none', padding: '0.8rem 1.4rem', borderRadius: '25px', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', boxShadow: '0 4px 15px rgba(37,211,102,0.35)', transition: 'transform 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <PhoneCall size={18} /> Chat Now on WhatsApp
              </button>
            </div>

            <div className="dash-help-grid">
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Frequently Asked Questions</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'var(--surface-alt)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>How do I modify my check-in dates or room suite?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>You can reschedule any hotel stay up to 48 hours before arrival free of charge via the Bookings tab or by contacting your concierge.</p>
                  </div>
                  <div style={{ padding: '1rem', background: 'var(--surface-alt)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>Are luxury airport transfers included with Hotel Suites?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>Yes! All VIP hotel resort reservations include private chauffeur transfers straight to your hotel suite.</p>
                  </div>
                </div>
              </div>

              <div style={{ padding: '1.5rem', background: 'var(--surface-alt)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-main)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare size={18} color="#2563eb" /> Direct Message Concierge
                </h4>
                <form onSubmit={(e) => { e.preventDefault(); showTemporaryNotice("Your inquiry has been routed to our live priority concierge team!"); }}>
                  <div className="form-group-dash" style={{ marginBottom: '1rem' }}>
                    <label>Subject</label>
                    <input type="text" placeholder="e.g., Suite Room Upgrade Request" required />
                  </div>
                  <div className="form-group-dash" style={{ marginBottom: '1rem' }}>
                    <label>Message Details</label>
                    <textarea rows="4" placeholder="Describe your request or arrival time..." required />
                  </div>
                  <button type="submit" className="package-book-btn" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Send size={14} /> Submit Priority Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="dash-section-box">
            <div className="dash-section-title">Profile & Preferences Setting</div>
            <form className="settings-form-grid" onSubmit={handleProfileSave}>
              <div className="form-group-dash">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={userInfo.name} 
                  onChange={(e) => setUserInfo({...userInfo, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group-dash">
                <label>Email Address (VIP Account ID)</label>
                <input 
                  type="email" 
                  value={userInfo.email} 
                  onChange={(e) => setUserInfo({...userInfo, email: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group-dash">
                <label>Phone Number / WhatsApp Concierge</label>
                <input 
                  type="text" 
                  value={userInfo.phone || ''} 
                  onChange={(e) => setUserInfo({...userInfo, phone: e.target.value})} 
                />
              </div>
              <div className="form-group-dash full-span" style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} color="#2563eb" /> Residential / Mailing Address
                </label>
                <input 
                  type="text" 
                  placeholder="Enter your full address (e.g., Gulshan-2, Dhaka)"
                  value={userInfo.address || ''} 
                  onChange={(e) => setUserInfo({...userInfo, address: e.target.value})} 
                />
              </div>
              <div className="form-group-dash">
                <label>Postal / Zip Code</label>
                <input 
                  type="text" 
                  placeholder="e.g., 1212 or 1000"
                  value={userInfo.zipCode || ''} 
                  onChange={(e) => setUserInfo({...userInfo, zipCode: e.target.value})} 
                />
              </div>
              <div className="form-group-dash">
                <label>Country / Nationality</label>
                <input 
                  type="text" 
                  placeholder="e.g., Bangladesh, United States, United Kingdom"
                  value={userInfo.country || ''} 
                  onChange={(e) => setUserInfo({...userInfo, country: e.target.value})} 
                />
              </div>
              <div className="form-group-dash">
                <label>Passport / ID Number</label>
                <input 
                  type="text" 
                  value={userInfo.passport} 
                  onChange={(e) => setUserInfo({...userInfo, passport: e.target.value})} 
                />
              </div>
              <div className="form-group-dash">
                <label>Preferred Currency</label>
                <select 
                  value={userInfo.currency} 
                  onChange={(e) => setUserInfo({...userInfo, currency: e.target.value})}
                >
                  <option value="USD ($)">USD ($)</option>
                  <option value="EUR (€)">EUR (€)</option>
                  <option value="BDT (৳)">BDT (৳)</option>
                  <option value="GBP (£)">GBP (£)</option>
                </select>
              </div>
              <div className="form-group-dash">
                <label>Account Security</label>
                <button 
                  type="button" 
                  style={{ padding: '0.65rem 1rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 600, textAlign: 'left' }}
                  onClick={() => showTemporaryNotice("Password reset verification link sent to your registered email.")}
                >
                  Change Account Password &rarr;
                </button>
              </div>
              <div className="form-group-dash full-span" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', paddingTop: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  id="notif"
                  checked={userInfo.notificationsEnabled} 
                  onChange={(e) => setUserInfo({...userInfo, notificationsEnabled: e.target.checked})}
                  style={{ width: '18px', height: '18px' }}
                />
                <label htmlFor="notif" style={{ cursor: 'pointer', fontWeight: 500 }}>Receive SMS & Email arrival notifications and resort upgrade vouchers</label>
              </div>
              <div className="full-span" style={{ marginTop: '0.5rem' }}>
                <button type="submit" className="package-book-btn" style={{ padding: '0.75rem 2rem', fontSize: '0.95rem' }}>
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* RIGHT SIDEBAR WIDGETS (Only shown in Overview tab for optimal space, or on desktop) */}
      {activeTab === 'overview' && (
        <aside className="dash-widgets-column">
          {/* WIDGET 1: CALENDAR */}
          <div className="calendar-widget-box">
            <div className="cal-header">
              <button 
                type="button" 
                className="cal-nav-btn"
                onClick={() => setCurrentMonthIdx((prev) => (prev - 1 + 12) % 12)}
              >
                <ChevronLeft size={16} />
              </button>
              <span>{monthNames[currentMonthIdx]} 2026</span>
              <button 
                type="button" 
                className="cal-nav-btn"
                onClick={() => setCurrentMonthIdx((prev) => (prev + 1) % 12)}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="cal-grid">
              <div className="cal-day-name">Su</div>
              <div className="cal-day-name">Mo</div>
              <div className="cal-day-name">Tu</div>
              <div className="cal-day-name">We</div>
              <div className="cal-day-name">Th</div>
              <div className="cal-day-name">Fr</div>
              <div className="cal-day-name">Sa</div>

              {/* Muted leading filler days */}
              <div className="cal-date muted">29</div>
              <div className="cal-date muted">30</div>
              <div className="cal-date muted">31</div>
              
              {/* Actual days in month */}
              {Array.from({ length: 28 }, (_, i) => i + 1).map(day => {
                const isSelected = selectedDate === day;
                const hasEvent = eventDates.includes(day);
                return (
                  <div 
                    key={day} 
                    className={`cal-date ${isSelected ? 'active' : ''} ${hasEvent ? 'has-event' : ''}`}
                    onClick={() => {
                      setSelectedDate(day);
                      if (hasEvent) {
                        showTemporaryNotice(`Selected ${monthNames[currentMonthIdx]} ${day} — VIP Resort Stay reservation detected!`);
                      }
                    }}
                  >
                    {day}
                  </div>
                );
              })}
              {/* Muted trailing days */}
              <div className="cal-date muted">1</div>
              <div className="cal-date muted">2</div>
              <div className="cal-date muted">3</div>
              <div className="cal-date muted">4</div>
            </div>
          </div>

          {/* WIDGET 2: UPCOMING STAYS */}
          <div className="calendar-widget-box">
            <div className="dash-section-header" style={{ marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>Upcoming Hotel Stays</div>
              <button 
                style={{ border: 'none', background: 'transparent', color: '#2563eb', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}
                onClick={() => setActiveTab('bookings')}
              >
                View All
              </button>
            </div>

            <div className="upcoming-trips-list">
              {upcomingTrips.map(trip => (
                <div key={trip.id} className="upcoming-trip-card">
                  <img src={trip.image} alt={trip.title} className="upcoming-thumb" />
                  <div className="upcoming-info">
                    <div className="upcoming-title" title={trip.title}>{trip.title}</div>
                    <div className="upcoming-meta">
                      <span className="upcoming-meta-item">
                        <CalendarIcon size={12} color="var(--text-muted)" /> {trip.dates}
                      </span>
                      <span className="upcoming-meta-item">
                        <UserIcon size={12} color="var(--text-muted)" /> {trip.guests}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* WIDGET 3: RECENT ACTIVITY */}
          <div className="calendar-widget-box">
            <div className="dash-section-header" style={{ marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>Recent Activity</div>
              <MoreHorizontal size={18} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
            </div>

            <div className="activity-timeline">
              {recentActivities.map(act => (
                <div key={act.id} className="activity-item">
                  <div className="activity-icon-circle">
                    {act.icon}
                  </div>
                  <div>
                    <div className="activity-text">{act.text}</div>
                    <div className="activity-time">{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};

export default UserDashboard;

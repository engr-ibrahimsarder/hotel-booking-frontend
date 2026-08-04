import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { fetchHotelDetails, fetchRoomsByHotel, createBooking, createPayment, fetchBookingsByHotel, fetchAllBookings, initiateSSLCommerz } from '../services/api';
import { MapPin, Star, Wifi, Coffee, Car, Wind } from 'lucide-react';
import './HotelDetails.css';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [hotelBookings, setHotelBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Booking states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('sslcommerz');

  const isLoggedIn = !!localStorage.getItem('token');
  const selectedRoomData = rooms.find(r => r.id === parseInt(selectedRoom));

  const calculateDays = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const calculateTotal = () => {
    if (!selectedRoomData) return 0;
    const price = selectedRoomData.base_price || selectedRoomData.price || 0;
    return price * calculateDays();
  };

  const handleLoginRedirect = (e) => {
    if (e) e.preventDefault();
    const msg = 'Please log in first to book a room. Redirecting to login page...';
    setBookingMessage(msg);
    toast.info(msg);
    localStorage.setItem('redirectAfterLogin', window.location.pathname + window.location.search);
    if (checkIn || checkOut || selectedRoom) {
      localStorage.setItem('pendingBooking', JSON.stringify({
        hotelId: id,
        checkIn,
        checkOut,
        selectedRoom,
        paymentMethod
      }));
    }
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingMessage('');
    
    const token = localStorage.getItem('token');
    if (!token) {
      handleLoginRedirect(e);
      return;
    }
    
    let userId = 1;
    try {
      const decoded = atob(token);
      userId = decoded.split(':')[0];
    } catch(err) {
      console.log('Using default userId 1');
    }

    setBookingLoading(true);
    
    const bookingData = {
      customer_id: userId,
      hotel_id: parseInt(id),
      room_id: parseInt(selectedRoom),
      check_in_date: checkIn,
      check_out_date: checkOut,
      total_price: calculateTotal(),
      net_payable: calculateTotal(),
      booking_status: paymentMethod === 'sslcommerz' ? 'pending' : 'confirmed'
    };

    try {
      const bookingRes = await createBooking(bookingData);
      
      if (paymentMethod === 'sslcommerz') {
        const userStr = localStorage.getItem('user');
        const userObj = userStr ? JSON.parse(userStr) : {};
        toast.info("🌐 Redirecting to SSLCommerz Secure Payment Gateway...");
        const sslRes = await initiateSSLCommerz({
          booking_id: bookingRes.data?.bookingId || 1,
          amount: calculateTotal(),
          customer_name: userObj.name || 'VIP Guest',
          customer_email: userObj.email || 'guest@example.com',
          customer_phone: userObj.phone || '01700000000',
          customer_address: userObj.address || 'Dhaka, Bangladesh'
        });
        if (sslRes.data?.url) {
          window.location.href = sslRes.data.url;
          return;
        }
      }

      const paymentData = {
        booking_id: bookingRes.data.bookingId,
        amount: calculateTotal(),
        payment_method: paymentMethod,
        payment_status: 'successful'
      };
      
      await createPayment(paymentData);
      
      const successMsg = 'Booking confirmed successfully! Redirecting to dashboard...';
      setBookingMessage(successMsg);
      toast.success(`🎉 ${successMsg}`);
      
      // Dispatch event for navbar notification
      window.dispatchEvent(new Event('newNotification'));
      
      // Reset form & redirect
      setCheckIn('');
      setCheckOut('');
      setSelectedRoom('');
      setPaymentMethod('sslcommerz');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      const errMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to create booking or payment.';
      setBookingMessage(`❌ ${errMsg}`);
      toast.error(errMsg);
      console.error(err);
    } finally {
      setBookingLoading(false);
    }
  };

  useEffect(() => {
    const loadHotelData = async () => {
      try {
        const hotelRes = await fetchHotelDetails(id);
        const roomsRes = await fetchRoomsByHotel(id);
        
        setHotel(hotelRes.data.data || hotelRes.data);
        setRooms(roomsRes.data.data || roomsRes.data || []);
      } catch (err) {
        console.error("Failed to fetch hotel details, using dummy data.", err);
        setHotel({
          id,
          name: "Grand Plaza Hotel",
          city: "New York",
          address: "123 5th Ave",
          description: "A luxury hotel in the heart of NYC with stunning views and premium amenities. Experience world-class service and unparalleled comfort.",
          imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        });
        setRooms([
          { id: 1, type: "Deluxe Room", base_price: 150, status: "available" },
          { id: 2, type: "Executive Suite", base_price: 300, status: "available" }
        ]);
      }

      try {
        const bRes = await fetchBookingsByHotel(id);
        setHotelBookings(bRes.data || []);
      } catch (bErr) {
        try {
          const allRes = await fetchAllBookings();
          const all = allRes.data || [];
          setHotelBookings(all.filter(b => parseInt(b.hotel_id) === parseInt(id)));
        } catch (e) {}
      } finally {
        setLoading(false);
      }
    };
    
    loadHotelData();

    // Restore selected dates and room if returning from login redirection
    const savedBooking = localStorage.getItem('pendingBooking');
    const token = localStorage.getItem('token');
    if (savedBooking && token) {
      try {
        const parsed = JSON.parse(savedBooking);
        if (parsed.hotelId === id || parseInt(parsed.hotelId) === parseInt(id)) {
          if (parsed.checkIn) setCheckIn(parsed.checkIn);
          if (parsed.checkOut) setCheckOut(parsed.checkOut);
          if (parsed.selectedRoom) setSelectedRoom(String(parsed.selectedRoom));
          if (parsed.paymentMethod) setPaymentMethod(parsed.paymentMethod);
          setBookingMessage('Welcome back! Your reservation details have been restored. You can now complete your booking.');
          localStorage.removeItem('pendingBooking');
        }
      } catch (err) {
        localStorage.removeItem('pendingBooking');
      }
    }
  }, [id]);

  const getRoomDateConflict = () => {
    if (!selectedRoom || !checkIn || !checkOut) return null;
    const reqStart = new Date(checkIn);
    const reqEnd = new Date(checkOut);
    if (isNaN(reqStart) || isNaN(reqEnd) || reqEnd <= reqStart) return null;

    for (const b of hotelBookings) {
      if (parseInt(b.room_id) === parseInt(selectedRoom) && b.booking_status !== 'cancelled') {
        const bookStart = new Date(b.check_in_date);
        const bookEnd = new Date(b.check_out_date);
        if (!isNaN(bookStart) && !isNaN(bookEnd)) {
          if (reqStart < bookEnd && reqEnd > bookStart) {
            const fromDate = bookStart.toISOString().split('T')[0];
            const toDate = bookEnd.toISOString().split('T')[0];
            return { fromDate, toDate };
          }
        }
      }
    }
    return null;
  };

  const conflict = getRoomDateConflict();

  if (loading) return <div className="loader">Loading hotel details...</div>;
  if (!hotel) return <div className="loader">Hotel not found.</div>;

  return (
    <div className="hotel-details-page container section">
      <div className="hotel-hero-image">
        <img src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'} alt={hotel.name} />
      </div>

      <div className="hotel-details-content">
        <div className="hotel-main-info glass-panel">
          <div className="hotel-header">
            <h1>{hotel.name}</h1>
            <div className="hotel-rating">
              <Star size={20} fill="var(--accent)" color="var(--accent)" />
              <Star size={20} fill="var(--accent)" color="var(--accent)" />
              <Star size={20} fill="var(--accent)" color="var(--accent)" />
              <Star size={20} fill="var(--accent)" color="var(--accent)" />
              <Star size={20} fill="var(--accent)" color="var(--accent)" />
            </div>
          </div>
          
          <div className="hotel-location">
            <MapPin size={18} />
            <span>{hotel.address}, {hotel.city}</span>
          </div>

          <div className="hotel-amenities">
            <div className="amenity"><Wifi size={18} /> Free WiFi</div>
            <div className="amenity"><Coffee size={18} /> Breakfast</div>
            <div className="amenity"><Car size={18} /> Parking</div>
            <div className="amenity"><Wind size={18} /> AC</div>
          </div>
          
          <div className="hotel-about">
            <h2>About this hotel</h2>
            <p>{hotel.description}</p>
          </div>
        </div>

        <div className="hotel-booking-section glass-panel">
          <h2>Book a Room</h2>
          
          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label>Check In</label>
              <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required={isLoggedIn} />
            </div>
            <div className="form-group">
              <label>Check Out</label>
              <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required={isLoggedIn} />
            </div>
            <div className="form-group">
              <label>Room Type</label>
              <select value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)} required={isLoggedIn}>
                <option value="">Select a room</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.type} - ${room.base_price || room.price}/night
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} required>
                <option value="sslcommerz">SSLCommerz (Online Gateway / bKash / Nagad / Cards)</option>
                <option value="card">Credit/Debit Card (Offline/Local)</option>
                <option value="bkash">bKash (Direct)</option>
                <option value="nagad">Nagad (Direct)</option>
                <option value="paypal">PayPal</option>
              </select>
            </div>
            
            {selectedRoomData && checkIn && checkOut && !conflict && (
              <div className="price-summary">
                <div className="price-row">
                  <span>Room charge ({calculateDays()} nights)</span>
                  <span>${calculateTotal()}</span>
                </div>
                <div className="price-row total">
                  <span>Total</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>
            )}

            {conflict && (
              <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem', lineHeight: '1.5', marginTop: '5px' }}>
                ⚠️ <strong>Dates Not Available:</strong> This room is already booked from <strong>{conflict.fromDate}</strong> to <strong>{conflict.toDate}</strong>.<br />
                Please select dates outside this reserved period or pick a different room.
              </div>
            )}

            {bookingMessage && <div style={{color: '#38bdf8', marginTop: '10px', fontWeight: '600'}}>{bookingMessage}</div>}

            <button 
              type={isLoggedIn ? "submit" : "button"} 
              className="btn btn-primary w-full" 
              onClick={!isLoggedIn ? handleLoginRedirect : undefined}
              disabled={bookingLoading || (isLoggedIn && (!selectedRoom || !!conflict))}
            >
              {bookingLoading ? 'Processing...' : (isLoggedIn ? 'Confirm Booking' : 'Login to Book Room')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;

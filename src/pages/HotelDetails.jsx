import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  useFetchHotelDetailsQuery, 
  useFetchRoomsQuery, 
  useFetchHotelBookingsQuery,
  useCreateBookingMutation,
  useProcessPaymentMutation 
} from '../services/apiSlice';
import axios from 'axios';
import { MapPin, Star, Wifi, Coffee, Car, Wind, BedDouble, Users, Maximize, ShieldCheck } from 'lucide-react';
import './HotelDetails.css';

const roomFallbackImages = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
];

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: hotelRes, isLoading: loadingHotel } = useFetchHotelDetailsQuery(id);
  const { data: roomsRes, isLoading: loadingRooms } = useFetchRoomsQuery(id);
  const { data: bookingsRes } = useFetchHotelBookingsQuery(id, { skip: !id });

  const [createBooking, { isLoading: bookingLoading }] = useCreateBookingMutation();
  const [createPayment] = useProcessPaymentMutation();

  // Booking states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [selectedRoomType, setSelectedRoomType] = useState(''); 
  const [selectedRoom, setSelectedRoom] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('sslcommerz');

  const isLoggedIn = !!localStorage.getItem('token');
  
  const hotel = (hotelRes?.data || hotelRes) || null;
  const rooms = (roomsRes?.data || roomsRes)?.length ? (roomsRes?.data || roomsRes) : [];
  const hotelBookings = bookingsRes?.data || bookingsRes || [];

  const selectedRoomData = rooms.find(r => r.id === parseInt(selectedRoom));

  // Group rooms by type for the new UI
  const roomAggregates = rooms.reduce((acc, room) => {
    const type = room.room_type_name || 'Premium Suite';
    if (!acc[type]) {
      acc[type] = {
        name: type,
        description: room.room_type_description || 'Experience ultimate comfort and luxury in this beautifully designed suite.',
        total: 0,
        available: 0,
        booked: 0,
        floors: new Set(),
        price: room.base_price,
        sampleRoomId: room.id,
        availableRooms: [] 
      };
    }
    acc[type].total++;
    if (room.status === 'available') {
      acc[type].available++;
      acc[type].availableRooms.push(room);
    }
    if (room.status === 'booked' || room.status === 'maintenance') acc[type].booked++;
    if (room.floor_number) acc[type].floors.add(room.floor_number);
    return acc;
  }, {});
  const aggregatedRooms = Object.values(roomAggregates);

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
    const msg = 'Please log in first to book a room.';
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
    setTimeout(() => navigate('/login'), 1000);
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
    } catch(err) {}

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
      const bookingRes = await createBooking(bookingData).unwrap();
      
      if (paymentMethod === 'sslcommerz') {
        const userStr = localStorage.getItem('user_info');
        const userObj = userStr ? JSON.parse(userStr) : {};
        toast.info("🌐 Redirecting to secure payment gateway...");
        
        const sslRes = await axios.post('http://localhost:5000/api/payments/initiate-sslcommerz', {
          booking_id: bookingRes.data?.bookingId || bookingRes.bookingId || 1,
          amount: calculateTotal(),
          customer_name: userObj.name || 'VIP Guest',
          customer_email: userObj.email || 'guest@example.com',
          customer_phone: userObj.phone || '01700000000',
          customer_address: userObj.address || 'Dhaka, Bangladesh'
        }, { headers: { Authorization: `Bearer ${token}` } });
        
        if (sslRes.data?.url) {
          window.location.href = sslRes.data.url;
          return;
        }
      }

      await createPayment({
        booking_id: bookingRes.data?.bookingId || bookingRes.bookingId,
        amount: calculateTotal(),
        payment_method: paymentMethod,
        payment_status: 'successful'
      }).unwrap();
      
      toast.success(`🎉 Booking confirmed!`);
      window.dispatchEvent(new Event('newNotification'));
      
      setCheckIn('');
      setCheckOut('');
      setSelectedRoom('');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      toast.error(err?.data?.error || err?.message || 'Failed to create booking.');
    }
  };

  useEffect(() => {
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
          toast.success('Your reservation details have been restored!');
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
            return { fromDate: bookStart.toISOString().split('T')[0], toDate: bookEnd.toISOString().split('T')[0] };
          }
        }
      }
    }
    return null;
  };

  const conflict = getRoomDateConflict();

  if (loadingHotel) return <div className="loader">Loading luxury details...</div>;
  if (!hotel) return <div className="loader">Hotel not found.</div>;

  return (
    <div className="hotel-details-page">
      {/* Immersive Hero Banner */}
      <div className="hotel-hero-banner">
        <img 
          src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'} 
          alt={hotel.name} 
          className="hotel-hero-bg" 
        />
        <div className="hotel-hero-overlay"></div>
        <div className="hotel-hero-content">
          <div className="hotel-rating-large">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="#fcd34d" color="#fcd34d" />
            ))}
          </div>
          <div className="hotel-title-group">
            <h1>{hotel.name}</h1>
            <div className="hotel-location-badge">
              <MapPin size={16} />
              {hotel.address}, {hotel.city}
            </div>
          </div>
        </div>
      </div>

      <div className="hotel-content-wrapper">
        {/* Left Content Area */}
        <div className="hotel-main-info">
          
          {/* About & Amenities Card */}
          <div className="glass-card">
            <div className="hotel-about-text">
              <h2>Experience {hotel.name}</h2>
              <p>{hotel.description || "Discover a world of unparalleled luxury and personalized service. Nestled in the heart of the city, our hotel offers breathtaking views, exquisite dining, and world-class amenities designed to make your stay unforgettable."}</p>
            </div>

            <div className="premium-amenities">
              <div className="amenity-pill"><Wifi size={20} /> High-Speed WiFi</div>
              <div className="amenity-pill"><Coffee size={20} /> Artisan Breakfast</div>
              <div className="amenity-pill"><Car size={20} /> Valet Parking</div>
              <div className="amenity-pill"><Wind size={20} /> Climate Control</div>
              <div className="amenity-pill"><ShieldCheck size={20} /> 24/7 Security</div>
            </div>
          </div>

          {/* Rooms Section */}
          {aggregatedRooms.length > 0 && (
            <div className="hotel-rooms-container">
              <h2 className="room-section-title">Select Your Sanctuary</h2>
              
              <div className="room-types-grid">
                {aggregatedRooms.map((rt, idx) => (
                  <div 
                    key={idx} 
                    className={`room-type-card ${selectedRoomType === rt.name ? 'active-type' : ''}`}
                    onClick={() => {
                      setSelectedRoomType(rt.name);
                      setSelectedRoom('');
                    }}
                  >
                    <div className="room-type-img-wrapper">
                      <img src={roomFallbackImages[idx % roomFallbackImages.length]} alt={rt.name} className="room-type-img" />
                      <div className="room-type-badge">Exclusive</div>
                    </div>
                    
                    <div className="room-type-content">
                      <div className="room-type-header">
                        <h3>{rt.name}</h3>
                        <div className="room-type-price">${rt.price}<small>/night</small></div>
                      </div>
                      
                      <div className="room-meta">
                        <span><BedDouble size={16} /> King Size</span>
                        <span><Users size={16} /> 2 Guests</span>
                        <span><Maximize size={16} /> 45m²</span>
                      </div>
                      
                      <p className="room-type-desc">{rt.description}</p>
                      
                      <div className="availability-indicator">
                        <div className="progress-labels">
                          <span className="label-avail">{rt.available} Available</span>
                          <span className="label-booked">{rt.booked} Booked</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill avail" style={{ width: `${(rt.available / rt.total) * 100}%` }}></div>
                          <div className="progress-fill booked" style={{ width: `${(rt.booked / rt.total) * 100}%` }}></div>
                        </div>
                      </div>
                      
                      <button className="select-type-btn">
                        {selectedRoomType === rt.name ? 'Selected' : 'View Rooms'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Specific Room Selection Matrix */}
              {selectedRoomType && (
                <div className="specific-room-matrix">
                  <h3 className="matrix-title">Choose your specific <span>{selectedRoomType}</span></h3>
                  
                  {(() => {
                    const selectedTypeData = aggregatedRooms.find(r => r.name === selectedRoomType);
                    if (!selectedTypeData || selectedTypeData.availableRooms.length === 0) {
                      return <p style={{color: 'rgba(255,255,255,0.6)'}}>No rooms available for this type currently.</p>;
                    }
                    
                    const roomsByFloor = selectedTypeData.availableRooms.reduce((acc, r) => {
                      const fl = r.floor_number || '1';
                      if (!acc[fl]) acc[fl] = [];
                      acc[fl].push(r);
                      return acc;
                    }, {});
                    
                    return Object.entries(roomsByFloor).map(([floor, fRooms]) => (
                      <div key={floor} className="floor-row">
                        <div className="floor-label">Floor {floor}</div>
                        <div className="room-pills">
                          {fRooms.map(r => (
                            <button
                              key={r.id}
                              className={`room-pill ${selectedRoom === String(r.id) ? 'selected-pill' : ''}`}
                              onClick={() => setSelectedRoom(String(r.id))}
                            >
                              {r.room_number}
                            </button>
                          ))}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Content Area - Booking Widget */}
        <div className="booking-widget-container">
          <div className="booking-widget-sticky">
            <h2 className="booking-widget-title">Reserve Your Stay</h2>
            
            <form onSubmit={handleBooking} className="premium-form">
              <div className="input-group">
                <label>Check In</label>
                <input 
                  type="date" 
                  className="premium-input" 
                  value={checkIn} 
                  onChange={e => setCheckIn(e.target.value)} 
                  required={isLoggedIn} 
                />
              </div>
              
              <div className="input-group">
                <label>Check Out</label>
                <input 
                  type="date" 
                  className="premium-input" 
                  value={checkOut} 
                  onChange={e => setCheckOut(e.target.value)} 
                  required={isLoggedIn} 
                />
              </div>

              <div className="input-group">
                <label>Room Category</label>
                <select 
                  className="premium-input"
                  value={selectedRoom} 
                  onChange={e => setSelectedRoom(e.target.value)} 
                  required={isLoggedIn}
                >
                  <option value="">Select a specific room</option>
                  {rooms.map(room => (
                    <option key={room.id} value={room.id} disabled={room.status !== 'available'}>
                      {room.type || room.room_type_name || room.name} - Room {room.room_number} (${room.base_price || room.price})
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>Payment Gateway</label>
                <select 
                  className="premium-input"
                  value={paymentMethod} 
                  onChange={e => setPaymentMethod(e.target.value)} 
                  required
                >
                  <option value="sslcommerz">SSLCommerz (Online Gateway)</option>
                  <option value="card">Credit/Debit Card (Direct)</option>
                  <option value="bkash">bKash</option>
                  <option value="nagad">Nagad</option>
                </select>
              </div>

              {selectedRoomData && checkIn && checkOut && !conflict && (
                <div className="price-summary-box">
                  <div className="price-summary-row">
                    <span>Rate ({calculateDays()} nights)</span>
                    <span>${calculateTotal()}</span>
                  </div>
                  <div className="price-summary-row total-row">
                    <span>Total Amount</span>
                    <span>${calculateTotal()}</span>
                  </div>
                </div>
              )}

              {conflict && (
                <div className="conflict-alert">
                  <strong>⚠️ Dates Unavailable:</strong><br />
                  This room is reserved from <strong>{conflict.fromDate}</strong> to <strong>{conflict.toDate}</strong>. Please change dates or select a different room.
                </div>
              )}

              <button 
                type={isLoggedIn ? "submit" : "button"} 
                className="btn-reserve" 
                onClick={!isLoggedIn ? handleLoginRedirect : undefined}
                disabled={bookingLoading || (isLoggedIn && (!selectedRoom || !!conflict))}
              >
                {bookingLoading ? 'Processing...' : (isLoggedIn ? 'Confirm Reservation' : 'Login to Continue')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;

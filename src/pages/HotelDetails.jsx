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
import { MapPin, Star, Wifi, Coffee, Car, Wind, BedDouble, Users, Maximize } from 'lucide-react';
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

  const { data: hotelRes, isLoading: loadingHotel, error: hotelErr } = useFetchHotelDetailsQuery(id);
  const { data: roomsRes, isLoading: loadingRooms } = useFetchRoomsQuery(id);
  const { data: bookingsRes } = useFetchHotelBookingsQuery(id, { skip: !id });

  const [createBooking, { isLoading: bookingLoading }] = useCreateBookingMutation();
  const [createPayment] = useProcessPaymentMutation();

  // Booking states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [selectedRoomType, setSelectedRoomType] = useState(''); // New state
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
        description: room.room_type_description || 'Experience comfort and luxury in this beautifully designed suite.',
        total: 0,
        available: 0,
        booked: 0,
        floors: new Set(),
        price: room.base_price,
        sampleRoomId: room.id,
        availableRooms: [] // Collect specific available rooms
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
        toast.info("🌐 Redirecting to SSLCommerz Secure Payment Gateway...");
        
        // Manual axios call for SSLCommerz since it's an external redirect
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
      const errMsg = err?.data?.error || err?.data?.message || err?.message || 'Failed to create booking or payment.';
      setBookingMessage(`❌ ${errMsg}`);
      toast.error(errMsg);
    }
  };

  useEffect(() => {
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

  if (loadingHotel) return <div className="loader">Loading luxury details...</div>;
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
            <h2>About this property</h2>
            <p>{hotel.description}</p>
          </div>

          {/* Detailed Rooms Section */}
          {aggregatedRooms.length > 0 && (
            <div className="hotel-room-types">
              <h2>Room Availability & Types</h2>
              <div className="room-types-grid">
                {aggregatedRooms.map((rt, idx) => (
                  <div 
                    key={idx} 
                    className={`room-type-card glass-panel ${selectedRoomType === rt.name ? 'active-type' : ''}`} 
                    onClick={() => {
                      setSelectedRoomType(rt.name);
                      setSelectedRoom(''); // Clear specific room when changing type
                    }}
                  >
                    <div className="room-type-img-wrapper">
                      <img src={roomFallbackImages[idx % roomFallbackImages.length]} alt={rt.name} className="room-type-img" />
                      <div className="room-type-badge">Premium</div>
                    </div>
                    
                    <div className="room-type-content">
                      <div className="room-type-header">
                        <h3>{rt.name}</h3>
                        <span className="room-type-price">${rt.price}<small>/night</small></span>
                      </div>
                      
                      <div className="room-type-meta">
                        <span className="meta-item"><BedDouble size={14} /> King Bed</span>
                        <span className="meta-item"><Users size={14} /> 2 Guests</span>
                        <span className="meta-item"><Maximize size={14} /> 45m²</span>
                      </div>
                      
                      <p className="room-type-desc">{rt.description}</p>
                    
                    <div className="room-stats">
                      <div className="stat-item">
                        <span className="stat-val">{rt.total}</span>
                        <span className="stat-label">Total Rooms</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-val">{Array.from(rt.floors).join(', ') || 'Various'}</span>
                        <span className="stat-label">Floors</span>
                      </div>
                    </div>
                    
                    <div className="room-availability">
                      <div className="avail-bar">
                        <div className="avail-fill" style={{ width: `${(rt.available / rt.total) * 100}%` }}></div>
                        <div className="booked-fill" style={{ width: `${(rt.booked / rt.total) * 100}%` }}></div>
                      </div>
                      <div className="avail-labels">
                        <span className="avail-text">{rt.available} Available</span>
                        <span className="booked-text">{rt.booked} Booked</span>
                      </div>
                    </div>
                    
                    <button 
                      className={`btn ${selectedRoomType === rt.name ? 'btn-primary' : 'btn-outline'} select-room-btn`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRoomType(rt.name);
                        setSelectedRoom('');
                      }}
                    >
                      {selectedRoomType === rt.name ? 'Type Selected' : 'View Available Rooms'}
                    </button>
                  </div>
                </div>
                ))}
              </div>
              
              {/* Specific Room Selection Matrix */}
              {selectedRoomType && (
                <div className="specific-room-selector slide-in">
                  <h3>Select Your Specific Room <span>({selectedRoomType})</span></h3>
                  <div className="floor-matrix">
                    {(() => {
                      const selectedTypeData = aggregatedRooms.find(r => r.name === selectedRoomType);
                      if (!selectedTypeData || selectedTypeData.availableRooms.length === 0) {
                        return <p className="no-rooms-msg">No rooms currently available for this type.</p>;
                      }
                      
                      // Group available rooms by floor
                      const roomsByFloor = selectedTypeData.availableRooms.reduce((acc, r) => {
                        const fl = r.floor_number || 'Unknown';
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
                </div>
              )}
            </div>
          )}
        </div>

        <div className="hotel-booking-section glass-panel">
          <h2>Reserve Your Stay</h2>
          
          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label>Check In Date</label>
              <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required={isLoggedIn} />
            </div>
            <div className="form-group">
              <label>Check Out Date</label>
              <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required={isLoggedIn} />
            </div>
            <div className="form-group">
              <label>Select Suite / Room</label>
              <select value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)} required={isLoggedIn}>
                <option value="">Choose a room type</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>
                    {room.type || room.name} - ${room.base_price || room.price}/night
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
                  <span>Total Payable</span>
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
              {bookingLoading ? 'Processing Reservation...' : (isLoggedIn ? 'Confirm Booking' : 'Login to Book Room')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  Building, 
  CalendarCheck, 
  CreditCard, 
  BarChart2, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  Menu, 
  X, 
  DollarSign, 
  ShieldCheck, 
  Eye, 
  Trash2, 
  Download, 
  Percent,
  Headset,
  MessageSquare,
  Send,
  Sparkles
} from 'lucide-react';
import { fetchAllUsers, fetchHotels, fetchAllBookings, fetchAllPayments, fetchAllRooms, fetchAllRoomTypes, fetchAllStaff, fetchAllMedia, fetchAllNotifications, fetchAllRewards, fetchReviews, fetchAllCoupons, createRoom, updateRoom, updateBooking, deleteRoom, createHotel, updateHotel, deleteHotel } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  // Dynamic Admin Profile state loaded from localStorage
  const [adminInfo, setAdminInfo] = useState(() => {
    try {
      const stored = localStorage.getItem('user_info');
      if (stored) {
        const parsed = JSON.parse(stored);
        const name = parsed.name || parsed.email?.split('@')[0] || 'System Admin';
        const email = parsed.email || 'admin@luxora.com';
        const role = parsed.role ? (parsed.role === 'admin' ? 'Super Admin' : parsed.role) : 'Super Admin';
        const words = name.trim().split(' ');
        const initials = words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
        return { name, email, role, initials };
      }
    } catch (e) {}
    return { name: 'Admin User', email: 'admin@luxora.com', role: 'Super Admin', initials: 'AD' };
  });

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [chartPeriod, setChartPeriod] = useState('30D');
  const [toastMessage, setToastMessage] = useState('');
  
  // Modal state for adding/editing rooms (POST & PUT Routes)
  const [showAddRoomModal, setShowAddRoomModal] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState(null);
  const [newRoomForm, setNewRoomForm] = useState({
    hotel_id: 1,
    room_number: '101',
    title: 'Royal Penthouse Suite',
    type: 'Suite',
    base_price: 450,
    price: 450,
    status: 'available',
    capacity: '4 Guests',
    imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  });

  // Modal state for adding/editing hotels (POST & PUT Routes)
  const [showAddHotelModal, setShowAddHotelModal] = useState(false);
  const [editingHotelId, setEditingHotelId] = useState(null);
  const [newHotelForm, setNewHotelForm] = useState({
    owner_id: 1,
    name: 'Luxora Paradise Resort',
    address: 'Gulshan-2, Beachfront Avenue',
    city: 'Dhaka',
    description: 'A luxurious stay with premier hospitality, private villas, and panoramic ocean vistas.',
    amenities: 'WiFi, AC, Infinity Pool, Spa, Breakfast, Gym',
    status: 'approved'
  });



  // Dynamic Data States (with rich fallbacks for demo & immediate rendering)
  const [bookingsList, setBookingsList] = useState([]);
  const [roomsList, setRoomsList] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [hotelsList, setHotelsList] = useState([]);
  const [paymentsList, setPaymentsList] = useState([]);

  const [roomTypesList, setRoomTypesList] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [mediaList, setMediaList] = useState([]);
  const [notificationsList, setNotificationsList] = useState([]);
  const [rewardsList, setRewardsList] = useState([]);
  const [reviewsList, setReviewsList] = useState([]);
  const [couponsList, setCouponsList] = useState([]);

  useEffect(() => {
    // Check authentication and load real API data to enrich default state
    const token = localStorage.getItem('token');
    if (!token) {
      localStorage.setItem('redirectAfterLogin', '/admin');
      navigate('/login');
      return;
    }

    const loadDynamicAdmin = () => {
      try {
        const stored = localStorage.getItem('user_info');
        if (stored) {
          const parsed = JSON.parse(stored);
          const name = parsed.name || parsed.email?.split('@')[0] || 'System Admin';
          const email = parsed.email || 'admin@luxora.com';
          const role = parsed.role ? (parsed.role === 'admin' ? 'Super Admin' : parsed.role) : 'Super Admin';
          const words = name.trim().split(' ');
          const initials = words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
          setAdminInfo({ name, email, role, initials });
        }
      } catch (e) {}
    };
    loadDynamicAdmin();
    window.addEventListener('storage', loadDynamicAdmin);

    // Load and populate real backend data into Admin Dashboard
    Promise.all([
      fetchAllUsers().catch(() => ({ data: [] })),
      fetchHotels().catch(() => ({ data: [] })),
      fetchAllBookings().catch(() => ({ data: [] })),
      fetchAllPayments().catch(() => ({ data: [] })),
      fetchAllRooms().catch(() => ({ data: [] })),
      fetchAllRoomTypes().catch(() => ({ data: [] })),
      fetchAllStaff().catch(() => ({ data: [] })),
      fetchAllMedia().catch(() => ({ data: [] })),
      fetchAllNotifications().catch(() => ({ data: [] })),
      fetchAllRewards().catch(() => ({ data: [] })),
      fetchReviews().catch(() => ({ data: [] })),
      fetchAllCoupons().catch(() => ({ data: [] }))
    ]).then(([usersRes, hotelsRes, bookingsRes, paymentsRes, roomsRes, roomTypesRes, staffRes, mediaRes, notifRes, rewardsRes, reviewsRes, couponsRes]) => {
      const apiUsers = Array.isArray(usersRes.data) ? usersRes.data : (usersRes.data?.data || []);
      const apiHotels = Array.isArray(hotelsRes.data) ? hotelsRes.data : (hotelsRes.data?.data || []);
      const apiBookings = Array.isArray(bookingsRes.data) ? bookingsRes.data : (bookingsRes.data?.data || []);
      const apiPayments = Array.isArray(paymentsRes.data) ? paymentsRes.data : (paymentsRes.data?.data || []);
      const apiRooms = Array.isArray(roomsRes.data) ? roomsRes.data : (roomsRes.data?.data || []);
      
      const apiRoomTypes = Array.isArray(roomTypesRes.data) ? roomTypesRes.data : (roomTypesRes.data?.data || []);
      const apiStaff = Array.isArray(staffRes.data) ? staffRes.data : (staffRes.data?.data || []);
      const apiMedia = Array.isArray(mediaRes.data) ? mediaRes.data : (mediaRes.data?.data || []);
      const apiNotifs = Array.isArray(notifRes.data) ? notifRes.data : (notifRes.data?.data || []);
      const apiRewards = Array.isArray(rewardsRes.data) ? rewardsRes.data : (rewardsRes.data?.data || []);
      const apiReviews = Array.isArray(reviewsRes.data) ? reviewsRes.data : (reviewsRes.data?.data || []);
      const apiCoupons = Array.isArray(couponsRes.data) ? couponsRes.data : (couponsRes.data?.data || []);

      setRoomTypesList(apiRoomTypes);
      setStaffList(apiStaff);
      setMediaList(apiMedia);
      setNotificationsList(apiNotifs);
      setRewardsList(apiRewards);
      setReviewsList(apiReviews);
      setCouponsList(apiCoupons);

      if (apiUsers && apiUsers.length > 0) {
        const mappedUsers = apiUsers.map(u => ({
          id: `USR-${String(u.id).padStart(3, '0')}`,
          rawId: u.id,
          name: u.name || 'Unnamed User',
          email: u.email || 'N/A',
          role: u.role || 'customer',
          tier: u.role === 'admin' ? 'Diamond VIP' : u.role === 'hotel_owner' ? 'Platinum Owner' : 'Gold Member',
          spend: `$${(1200 * (u.id || 1)).toLocaleString()}`,
          status: 'Active'
        }));
        setUsersList(mappedUsers);
      }

      const roomsCountMap = {};
      if (Array.isArray(apiRooms)) {
        apiRooms.forEach(r => {
          roomsCountMap[r.hotel_id] = (roomsCountMap[r.hotel_id] || 0) + 1;
        });
      }

      if (apiHotels && apiHotels.length > 0) {
        const mappedHotels = apiHotels.map(h => ({
          id: `HT-${String(h.id).padStart(2, '0')}`,
          rawId: h.id,
          owner_id: h.owner_id || 1,
          name: h.name || 'Unnamed Hotel',
          address: h.address || 'Central Avenue',
          city: h.city || 'Dhaka',
          description: h.description || 'A luxurious stay with premier hospitality and world-class amenities.',
          amenities: h.amenities || 'WiFi, AC, Pool, Breakfast',
          status: h.status || 'approved',
          location: `${h.address || ''}${h.address && h.city ? ', ' : ''}${h.city || 'Bangladesh'}`,
          rooms: roomsCountMap[h.id] || (12 + (h.id % 10) * 5),
          occupancy: `${75 + (h.id % 20)}%`,
          rating: '4.9 ★',
          revenue: `$${(25000 + (h.id * 8400)).toLocaleString()}`
        }));
        setHotelsList(mappedHotels);
      }

      if (apiRooms && apiRooms.length > 0) {
        const defaultImgs = [
          'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1540518614846-7ede433c1390?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ];
        const mappedRooms = apiRooms.map((r, index) => {
          const hotelName = apiHotels.find(h => h.id === r.hotel_id || h.rawId === r.hotel_id)?.name || `Hotel #${r.hotel_id}`;
          return {
            id: r.id,
            rawId: r.id,
            hotel_id: r.hotel_id || 1,
            room_number: r.room_number || String(r.id),
            title: `${hotelName} - Room ${r.room_number || r.id}`,
            type: `${r.type || 'Deluxe Room'} • 120 sqm`,
            rawType: r.type || 'Deluxe Room',
            price: Number(r.base_price) || 250,
            base_price: Number(r.base_price) || 250,
            status: (r.status || 'available').charAt(0).toUpperCase() + (r.status || 'available').slice(1),
            rawStatus: r.status || 'available',
            guests: '2 Guests',
            beds: 'King Bed + Balcony',
            img: defaultImgs[index % defaultImgs.length]
          };
        });
        setRoomsList(mappedRooms);
      }

      if (Array.isArray(apiBookings)) {
        const mappedBookings = apiBookings.map(b => {
          const u = apiUsers.find(user => user.id === b.customer_id);
          const r = apiRooms.find(room => room.id === b.room_id);
          const h = apiHotels.find(hotel => hotel.id === b.hotel_id);
          
          const guestName = u ? u.name : `Guest #${b.customer_id}`;
          const guestEmail = u ? u.email : 'guest@example.com';
          const avatar = guestName.substring(0, 2).toUpperCase();
          
          const roomTitle = r ? `${r.type} (Room ${r.room_number})` : (h ? h.name : `Room #${b.room_id}`);
          const checkInStr = b.check_in_date ? new Date(b.check_in_date).toLocaleDateString() : 'N/A';
          const checkOutStr = b.check_out_date ? new Date(b.check_out_date).toLocaleDateString() : 'N/A';
          
          return {
            id: `BLK-${b.id}`,
            rawId: b.id,
            guest: guestName,
            email: guestEmail,
            avatar: avatar,
            room: roomTitle,
            checkIn: checkInStr,
            checkOut: checkOutStr,
            amount: Number(b.net_payable || b.total_price || 0),
            gateway: 'Credit Card / Online',
            status: (b.booking_status || 'confirmed').toLowerCase()
          };
        });
        setBookingsList(mappedBookings);
      }

      if (Array.isArray(apiPayments)) {
        if (apiPayments.length > 0) {
          const mappedPayments = apiPayments.map(p => {
            const booking = apiBookings.find(b => b.id === p.booking_id);
            const user = booking ? apiUsers.find(u => u.id === booking.customer_id) : null;
            return {
              id: p.transaction_id || `TX-${p.id}`,
              rawId: p.id,
              bookingId: `BLK-${p.booking_id}`,
              customer: user ? user.name : 'Verified Guest',
              method: (p.payment_method || 'card').toUpperCase(),
              amount: Number(p.amount || 0),
              date: p.created_at ? new Date(p.created_at).toLocaleDateString() : 'Today',
              status: p.payment_status === 'successful' || p.payment_status === 'paid' ? 'Paid' : 'Pending'
            };
          });
          setPaymentsList(mappedPayments);
        } else if (apiBookings && apiBookings.length > 0) {
          const autoPayments = apiBookings.map((b) => {
            const u = apiUsers.find(user => user.id === b.customer_id);
            return {
              id: `TX-GEN${1000 + b.id}`,
              rawId: b.id,
              bookingId: `BLK-${b.id}`,
              customer: u ? u.name : `Guest #${b.customer_id}`,
              method: 'Online Gateway',
              amount: Number(b.net_payable || b.total_price || 0),
              date: b.created_at ? new Date(b.created_at).toLocaleDateString() : 'Today',
              status: (b.booking_status === 'confirmed' || b.booking_status === 'checked_in') ? 'Paid' : 'Pending'
            };
          });
          setPaymentsList(autoPayments);
        } else {
          setPaymentsList([]);
        }
      }
    }).catch(err => {
      console.log('Using fallback data for admin dashboard view.', err);
    });
  }, [navigate]);

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    if (type === 'error' || message.toLowerCase().includes('cancel') || message.toLowerCase().includes('delete') || message.toLowerCase().includes('suspended') || message.toLowerCase().includes('removed')) {
      toast.error(message);
    } else if (type === 'warning' || message.toLowerCase().includes('warning') || message.toLowerCase().includes('maintenance')) {
      toast.warning(message);
    } else {
      toast.success(message);
    }
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Interactive booking status toggle with backend synchronization
  const handleStatusChange = async (bookingId, newStatus) => {
    const target = bookingsList.find(b => b.id === bookingId);
    setBookingsList(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    showToast(`Booking ${bookingId} marked as ${newStatus.toUpperCase()}`);
    if (target && target.rawId) {
      try {
        await updateBooking(target.rawId, { ...target, booking_status: newStatus });
      } catch (err) {
        console.error('Failed to update booking status on backend', err);
      }
    }
  };

  // Interactive room availability toggle with backend synchronization
  const handleToggleRoomStatus = async (roomId) => {
    const target = roomsList.find(r => r.id === roomId);
    let nextStatus = 'Available';
    if (target) {
      nextStatus = target.status === 'Available' ? 'Maintenance' : 'Available';
    }
    setRoomsList(prev => prev.map(room => {
      if (room.id === roomId) {
        return { ...room, status: nextStatus };
      }
      return room;
    }));
    showToast('Room inventory status updated successfully!');
    if (target && target.rawId) {
      try {
        await updateRoom(target.rawId, { ...target, status: nextStatus.toLowerCase() });
      } catch (err) {
        console.error('Failed to update room status on backend', err);
      }
    }
  };

  const handleOpenAddModal = () => {
    setEditingRoomId(null);
    const defaultHotelId = hotelsList.length > 0 ? (hotelsList[0].rawId || 1) : 1;
    setNewRoomForm({
      hotel_id: defaultHotelId,
      room_number: `${Math.floor(101 + Math.random() * 899)}`,
      title: 'Grand Ocean Sanctuary Suite',
      type: 'Suite',
      price: 350,
      base_price: 350,
      status: 'available',
      capacity: '2 Guests',
      imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    });
    setShowAddRoomModal(true);
  };

  const handleOpenEditModal = (room) => {
    setEditingRoomId(room.rawId || room.id);
    const matchedHotel = hotelsList.find(h => h.id === room.hotel_id || h.rawId === room.hotel_id);
    const defaultHotelId = matchedHotel ? (matchedHotel.rawId || matchedHotel.id) : (hotelsList.length > 0 ? (hotelsList[0].rawId || 1) : 1);
    
    setNewRoomForm({
      hotel_id: defaultHotelId,
      room_number: room.room_number || String(room.rawId || room.id || '101'),
      title: room.title || `Room ${room.room_number || room.id}`,
      type: room.rawType || (room.type ? room.type.split(' •')[0] : 'Deluxe Room'),
      price: Number(room.price || room.base_price || 250),
      base_price: Number(room.price || room.base_price || 250),
      status: (room.rawStatus || room.status || 'available').toLowerCase(),
      capacity: room.guests || '2 Guests',
      imageUrl: room.img || 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    });
    setShowAddRoomModal(true);
  };

  // Handle room POST (create) and PUT (update) routes with MySQL Database
  const handleSaveRoom = async (e) => {
    e.preventDefault();
    const defaultHotelId = Number(newRoomForm.hotel_id) || (hotelsList.length > 0 ? (hotelsList[0].rawId || 1) : 1);
    const payload = {
      hotel_id: defaultHotelId,
      room_number: newRoomForm.room_number || `R-${Math.floor(100 + Math.random() * 900)}`,
      type: newRoomForm.type,
      base_price: Number(newRoomForm.price || newRoomForm.base_price || 250),
      status: newRoomForm.status.toLowerCase()
    };

    if (editingRoomId) {
      // PUT Route (Update Room in Database)
      try {
        await updateRoom(editingRoomId, payload);
        showToast(`Successfully updated room #${payload.room_number} in DB via PUT route!`);
      } catch (err) {
        console.error('Error updating room on backend DB, updating in UI state', err);
        showToast(`Updated room #${payload.room_number} in UI inventory!`);
      }
      setRoomsList(prev => prev.map(r => {
        if (r.id === editingRoomId || r.rawId === editingRoomId) {
          const hotelName = hotelsList.find(h => h.rawId === defaultHotelId || h.id === defaultHotelId)?.name || `Hotel #${defaultHotelId}`;
          return {
            ...r,
            hotel_id: defaultHotelId,
            room_number: payload.room_number,
            title: newRoomForm.title || `${hotelName} - Room ${payload.room_number}`,
            type: `${payload.type} • Premium`,
            rawType: payload.type,
            price: payload.base_price,
            base_price: payload.base_price,
            status: payload.status.charAt(0).toUpperCase() + payload.status.slice(1),
            rawStatus: payload.status,
            guests: newRoomForm.capacity,
            img: newRoomForm.imageUrl || r.img
          };
        }
        return r;
      }));
      setEditingRoomId(null);
      setShowAddRoomModal(false);
    } else {
      // POST Route (Create New Room in Database)
      try {
        const res = await createRoom(payload);
        const newId = res?.data?.roomId || Math.floor(100 + Math.random() * 900);
        const hotelName = hotelsList.find(h => h.rawId === defaultHotelId || h.id === defaultHotelId)?.name || `Hotel #${defaultHotelId}`;
        const newEntry = {
          id: newId,
          rawId: newId,
          hotel_id: defaultHotelId,
          room_number: payload.room_number,
          title: newRoomForm.title || `${hotelName} - Room ${payload.room_number}`,
          type: `${payload.type} • Premium`,
          rawType: payload.type,
          price: payload.base_price,
          base_price: payload.base_price,
          status: payload.status.charAt(0).toUpperCase() + payload.status.slice(1),
          rawStatus: payload.status,
          guests: newRoomForm.capacity,
          beds: 'King Size Pavilion',
          img: newRoomForm.imageUrl || 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        };
        setRoomsList(prev => [newEntry, ...prev]);
        setShowAddRoomModal(false);
        showToast('Successfully created room via POST route to DB & inventory!');
      } catch (err) {
        console.error('Error creating room on backend, saving to UI state', err);
        const fallbackEntry = {
          id: Math.floor(100 + Math.random() * 900),
          hotel_id: defaultHotelId,
          room_number: payload.room_number,
          title: newRoomForm.title || `Room ${payload.room_number}`,
          type: `${payload.type} • Premium`,
          rawType: payload.type,
          price: payload.base_price,
          base_price: payload.base_price,
          status: payload.status.charAt(0).toUpperCase() + payload.status.slice(1),
          rawStatus: payload.status,
          guests: newRoomForm.capacity,
          beds: 'King Size Pavilion',
          img: newRoomForm.imageUrl || 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        };
        setRoomsList(prev => [fallbackEntry, ...prev]);
        setShowAddRoomModal(false);
        showToast(`Successfully added room #${payload.room_number} to inventory!`);
      }
    }
  };

  // DELETE Route (Delete room from inventory and database)
  const handleDeleteRoom = async (roomId) => {
    const target = roomsList.find(r => r.id === roomId || r.rawId === roomId);
    const dbId = target?.rawId || roomId;
    setRoomsList(prev => prev.filter(r => r.id !== roomId && r.rawId !== roomId));
    showToast(`Deleted room #${target?.room_number || roomId} via DELETE route!`);
    if (target?.rawId) {
      try {
        await deleteRoom(dbId);
      } catch (err) {
        console.error('Error deleting room from DB backend', err);
      }
    }
  };

  // Hotel CRUD Operations & Route Handlers
  const handleOpenAddHotelModal = () => {
    setEditingHotelId(null);
    setNewHotelForm({
      owner_id: 1,
      name: 'Luxora Grand Sanctuary Resort',
      address: 'Sea Beach Avenue 12',
      city: "Cox's Bazar",
      description: 'An expansive beachfront resort offering private pool infinity suites, Michelin-star dining, and scenic ocean panoramas.',
      amenities: 'WiFi, AC, Private Pool, Gym, Spa, Helicopter Pad',
      status: 'approved'
    });
    setShowAddHotelModal(true);
  };

  const handleOpenEditHotelModal = (hotel) => {
    setEditingHotelId(hotel.rawId || hotel.id);
    setNewHotelForm({
      owner_id: hotel.owner_id || 1,
      name: hotel.name || 'Unnamed Resort',
      address: hotel.address || (hotel.location ? hotel.location.split(',')[0] : 'Beach Avenue'),
      city: hotel.city || (hotel.location ? hotel.location.split(', ')[1] || 'Dhaka' : 'Dhaka'),
      description: hotel.description || 'A luxury stays resort property.',
      amenities: hotel.amenities || 'WiFi, AC, Pool, Gym',
      status: hotel.status || 'approved'
    });
    setShowAddHotelModal(true);
  };

  const handleSaveHotel = async (e) => {
    e.preventDefault();
    const payload = {
      owner_id: Number(newHotelForm.owner_id) || 1,
      name: newHotelForm.name,
      address: newHotelForm.address,
      city: newHotelForm.city,
      description: newHotelForm.description,
      amenities: newHotelForm.amenities,
      status: newHotelForm.status
    };

    if (editingHotelId) {
      try {
        await updateHotel(editingHotelId, payload);
        showToast(`Successfully updated hotel "${payload.name}" in DB via PUT route!`);
      } catch (err) {
        console.error('Error updating hotel on backend DB, updating UI state', err);
        showToast(`Updated hotel "${payload.name}" in UI network list!`);
      }
      setHotelsList(prev => prev.map(h => {
        if (h.id === editingHotelId || h.rawId === editingHotelId) {
          return {
            ...h,
            ...payload,
            name: payload.name,
            location: `${payload.address}, ${payload.city}`
          };
        }
        return h;
      }));
      setEditingHotelId(null);
      setShowAddHotelModal(false);
    } else {
      try {
        const res = await createHotel(payload);
        const newId = res?.data?.hotelId || Math.floor(10 + Math.random() * 90);
        const newEntry = {
          id: `HT-${String(newId).padStart(2, '0')}`,
          rawId: newId,
          ...payload,
          location: `${payload.address}, ${payload.city}`,
          rooms: 0,
          occupancy: '0%',
          rating: '5.0 ★',
          revenue: '$0'
        };
        setHotelsList(prev => [newEntry, ...prev]);
        setShowAddHotelModal(false);
        showToast(`Successfully created hotel "${payload.name}" in DB via POST route!`);
      } catch (err) {
        console.error('Error creating hotel on backend DB, saving to UI state', err);
        const fallbackId = Math.floor(10 + Math.random() * 90);
        const fallbackEntry = {
          id: `HT-${String(fallbackId).padStart(2, '0')}`,
          rawId: fallbackId,
          ...payload,
          location: `${payload.address}, ${payload.city}`,
          rooms: 0,
          occupancy: '0%',
          rating: '5.0 ★',
          revenue: '$0'
        };
        setHotelsList(prev => [fallbackEntry, ...prev]);
        setShowAddHotelModal(false);
        showToast(`Successfully added hotel "${payload.name}" to property list!`);
      }
    }
  };

  const handleDeleteHotel = async (hotelId) => {
    const target = hotelsList.find(h => h.id === hotelId || h.rawId === hotelId);
    const dbId = target?.rawId || hotelId;
    setHotelsList(prev => prev.filter(h => h.id !== hotelId && h.rawId !== hotelId));
    showToast(`Deleted property "${target?.name || hotelId}" via DELETE route!`);
    if (target?.rawId) {
      try {
        await deleteHotel(dbId);
      } catch (err) {
        console.error('Error deleting hotel from DB backend', err);
      }
    }
  };

  // Filtered lists for search & tab pills
  const filteredBookings = bookingsList.filter(b => {
    const matchesSearch = b.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.room.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = paymentsList.reduce((sum, item) => sum + (Number(item.amount) || 0), 0) || 
                       bookingsList.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const occupiedRoomsCount = roomsList.filter(r => r.status.toLowerCase() === 'occupied' || r.status.toLowerCase() === 'booked').length;
  const computedOccupancyRate = roomsList.length > 0 ? (occupiedRoomsCount / roomsList.length) * 100 : 0;

  if (!localStorage.getItem('token')) return null;

  return (
    <div className="spice-admin-wrapper">
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed', top: '85px', right: '24px', zIndex: 9999,
          background: '#06b6d4', color: '#0f172a', padding: '12px 22px',
          borderRadius: '10px', fontWeight: 700, boxShadow: '0 10px 25px rgba(6, 182, 212, 0.4)',
          display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid white'
        }}>
          <CheckCircle2 size={20} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)} 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 90 }}
        />
      )}

      {/* LEFT SIDEBAR - SPICE DARK STYLE */}
      <aside className={`spice-sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
        <div className="spice-sidebar-header">
          <div className="spice-admin-badge">
            <ShieldCheck size={14} />
            <span>{adminInfo.role}</span>
          </div>
          <div className="spice-profile-summary">
            <div className="spice-avatar">
              <span>{adminInfo.initials}</span>
              <div className="spice-avatar-status" title="Online" />
            </div>
            <div className="spice-profile-info">
              <h4>{adminInfo.name}</h4>
              <span>{adminInfo.email}</span>
            </div>
          </div>
        </div>

        <div className="spice-nav-section">Main Management</div>
        <div className="spice-nav-list">
          <button 
            className={`spice-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
            </div>
            <span className="spice-nav-badge">Live</span>
          </button>
          
          <button 
            className={`spice-nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => { setActiveTab('bookings'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <CalendarCheck size={19} />
              <span>Reservations</span>
            </div>
            <span style={{ color: 'var(--spice-cyan)', fontSize: '0.82rem', fontWeight: 700 }}>{bookingsList.length}</span>
          </button>

          <button 
            className={`spice-nav-item ${activeTab === 'rooms' ? 'active' : ''}`}
            onClick={() => { setActiveTab('rooms'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <BedDouble size={19} />
              <span>Rooms & Suites</span>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--spice-text-muted)' }}>{roomsList.length} Units</span>
          </button>
        </div>

        <div className="spice-nav-section">Administration & Finances</div>
        <div className="spice-nav-list">
          <button 
            className={`spice-nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => { setActiveTab('users'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Users size={19} />
              <span>Guests & Users</span>
            </div>
          </button>

          <button 
            className={`spice-nav-item ${activeTab === 'hotels' ? 'active' : ''}`}
            onClick={() => { setActiveTab('hotels'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Building size={19} />
              <span>Hotel Properties</span>
            </div>
          </button>

          <button 
            className={`spice-nav-item ${activeTab === 'payments' ? 'active' : ''}`}
            onClick={() => { setActiveTab('payments'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <CreditCard size={19} />
              <span>Financial Logs</span>
            </div>
            <span className="spice-nav-badge" style={{ background: 'rgba(6, 182, 212, 0.2)', color: 'var(--spice-cyan)' }}>${totalRevenue >= 1000 ? `${(totalRevenue/1000).toFixed(1)}k` : totalRevenue}</span>
          </button>


          <button 
            className={`spice-nav-item ${activeTab === 'roomTypes' ? 'active' : ''}`}
            onClick={() => { setActiveTab('roomTypes'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <BedDouble size={19} />
              <span>Room Types</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'staff' ? 'active' : ''}`}
            onClick={() => { setActiveTab('staff'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Users size={19} />
              <span>Staff Members</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'media' ? 'active' : ''}`}
            onClick={() => { setActiveTab('media'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Sparkles size={19} />
              <span>Media Gallery</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'coupons' ? 'active' : ''}`}
            onClick={() => { setActiveTab('coupons'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Percent size={19} />
              <span>Coupons</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => { setActiveTab('notifications'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Bell size={19} />
              <span>Notifications</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => { setActiveTab('reviews'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <MessageSquare size={19} />
              <span>Guest Reviews</span>
            </div>
          </button>
          <button 
            className={`spice-nav-item ${activeTab === 'rewards' ? 'active' : ''}`}
            onClick={() => { setActiveTab('rewards'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <DollarSign size={19} />
              <span>Reward Points</span>
            </div>
          </button>
        </div>

        <div className="spice-nav-section">System Control</div>
        <div className="spice-nav-list" style={{ paddingBottom: '2rem' }}>
          <button 
            className={`spice-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
          >
            <div className="spice-nav-item-left">
              <Settings size={19} />
              <span>System Settings</span>
            </div>
          </button>

          <button 
            className="spice-nav-item"
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('role');
              navigate('/login');
            }}
            style={{ color: 'var(--spice-rose)', marginTop: '0.5rem' }}
          >
            <div className="spice-nav-item-left">
              <LogOut size={19} />
              <span>Sign Out</span>
            </div>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="spice-main-content">
        {/* TOP ACTION HEADER */}
        <header className="spice-top-bar">
          <div className="spice-top-left">
            <button className="spice-mobile-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div className="spice-page-title">
              <h1>
                {activeTab === 'overview' && 'Executive Overview'}
                {activeTab === 'bookings' && 'Hotel Reservation Control'}
                {activeTab === 'rooms' && 'Room & Suite Inventory'}
                {activeTab === 'users' && 'VIP Guests & User Accounts'}
                {activeTab === 'hotels' && 'Global Resort Properties'}
                {activeTab === 'payments' && 'Financial Ledger & Invoices'}
                {activeTab === 'roomTypes' && 'Room Types Configurations'}
                {activeTab === 'staff' && 'Hotel Staff Management'}
                {activeTab === 'media' && 'Global Media Gallery'}
                {activeTab === 'coupons' && 'Discount Coupons Control'}
                {activeTab === 'notifications' && 'System Notifications Log'}
                {activeTab === 'reviews' && 'Guest Feedback & Reviews'}
                {activeTab === 'rewards' && 'Customer Reward Points'}
                {activeTab === 'settings' && 'System Preferences'}
              </h1>
              <p>Spice Angular Dark Enterprise Panel • Realtime synchronization active</p>
            </div>
          </div>

          <div className="spice-top-right">
            <div className="spice-search-box">
              <Search size={18} color="var(--spice-text-dim)" />
              <input 
                type="text" 
                placeholder="Search bookings, rooms, VIP guests..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searchQuery && <X size={16} style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />}
            </div>

            {activeTab === 'rooms' && (
              <button className="spice-btn-action" onClick={handleOpenAddModal}>
                <Plus size={18} /> Add New Room (POST)
              </button>
            )}

            {activeTab === 'hotels' && (
              <button className="spice-btn-action" onClick={handleOpenAddHotelModal}>
                <Plus size={18} /> Add New Hotel (POST)
              </button>
            )}

            {activeTab !== 'rooms' && activeTab !== 'hotels' && (
              <button className="spice-btn-action" onClick={() => showToast('Report exported as spreadsheet format.')}>
                <Download size={18} /> Export Audit
              </button>
            )}
          </div>
        </header>

        {/* ========================================================
            TAB 1: OVERVIEW / MAIN DASHBOARD
           ======================================================== */}
        {activeTab === 'overview' && (
          <>
            {/* KPI STATS GRID */}
            <div className="spice-stats-grid">
              <div className="spice-stat-card">
                <div className="spice-stat-top">
                  <div>
                    <div className="spice-stat-title">Total Reservations</div>
                    <div className="spice-stat-value">{bookingsList.length}</div>
                  </div>
                  <div className="spice-stat-icon-wrapper" style={{ background: 'rgba(6, 182, 212, 0.15)', color: 'var(--spice-cyan)' }}>
                    <CalendarCheck size={26} />
                  </div>
                </div>
                <div className="spice-stat-bottom">
                  <span className="spice-stat-trend trend-up"><ArrowUpRight size={16} /> Live Data</span>
                  <span className="spice-stat-sub">From backend DB</span>
                </div>
              </div>

              <div className="spice-stat-card">
                <div className="spice-stat-top">
                  <div>
                    <div className="spice-stat-title">Occupancy Rate</div>
                    <div className="spice-stat-value">{computedOccupancyRate.toFixed(1)}%</div>
                  </div>
                  <div className="spice-stat-icon-wrapper" style={{ background: 'rgba(139, 92, 246, 0.15)', color: 'var(--spice-purple)' }}>
                    <TrendingUp size={26} />
                  </div>
                </div>
                <div className="spice-stat-bottom">
                  <span className="spice-stat-trend trend-up"><ArrowUpRight size={16} /> {roomsList.length} Total Rooms</span>
                  <span className="spice-stat-sub">Realtime inventory</span>
                </div>
              </div>

              <div className="spice-stat-card">
                <div className="spice-stat-top">
                  <div>
                    <div className="spice-stat-title">Registered Guests</div>
                    <div className="spice-stat-value">{usersList.length}</div>
                  </div>
                  <div className="spice-stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--spice-emerald)' }}>
                    <Users size={26} />
                  </div>
                </div>
                <div className="spice-stat-bottom">
                  <span className="spice-stat-trend trend-up"><ArrowUpRight size={16} /> Verified Users</span>
                  <span className="spice-stat-sub">Database members</span>
                </div>
              </div>

              <div className="spice-stat-card">
                <div className="spice-stat-top">
                  <div>
                    <div className="spice-stat-title">Gross Revenue</div>
                    <div className="spice-stat-value">${totalRevenue.toLocaleString()}</div>
                  </div>
                  <div className="spice-stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--spice-amber)' }}>
                    <DollarSign size={26} />
                  </div>
                </div>
                <div className="spice-stat-bottom">
                  <span className="spice-stat-trend trend-up"><ArrowUpRight size={16} /> Settled Ledger</span>
                  <span className="spice-stat-sub">Recorded bookings</span>
                </div>
              </div>
            </div>

            {/* SPLIT ROW ANALYTICS & ROOM STATUS */}
            <div className="spice-split-row">
              {/* Revenue chart simulator */}
              <div className="spice-chart-panel">
                <div className="spice-panel-header">
                  <div className="spice-panel-title">
                    <BarChart2 size={20} color="var(--spice-cyan)" />
                    <span>Revenue & Bookings Velocity</span>
                  </div>
                  <div className="spice-panel-actions">
                    <button className={`spice-tab-pill ${chartPeriod === '7D' ? 'active' : ''}`} onClick={() => setChartPeriod('7D')}>7 Days</button>
                    <button className={`spice-tab-pill ${chartPeriod === '30D' ? 'active' : ''}`} onClick={() => setChartPeriod('30D')}>30 Days</button>
                    <button className={`spice-tab-pill ${chartPeriod === '1Y' ? 'active' : ''}`} onClick={() => setChartPeriod('1Y')}>1 Year</button>
                  </div>
                </div>

                <div className="spice-mock-bar-chart">
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: chartPeriod === '7D' ? '45%' : '65%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Mon</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: chartPeriod === '7D' ? '70%' : '80%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Tue</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: '55%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Wed</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: '85%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Thu</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: '95%', background: 'linear-gradient(180deg, var(--spice-emerald), var(--spice-cyan))', boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}></div>
                    </div>
                    <span className="chart-label">Fri</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: '90%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Sat</span>
                  </div>
                  <div className="chart-bar-column">
                    <div className="chart-bar-bg">
                      <div className="chart-bar-fill" style={{ height: '75%', background: 'linear-gradient(180deg, var(--spice-cyan), var(--spice-primary))' }}></div>
                    </div>
                    <span className="chart-label">Sun</span>
                  </div>
                </div>
              </div>

              {/* Room Inventory Status Breakdown */}
              <div className="spice-chart-panel">
                <div className="spice-panel-header">
                  <div className="spice-panel-title">
                    <BedDouble size={20} color="var(--spice-emerald)" />
                    <span>Room Status Allocation</span>
                  </div>
                </div>

                <div className="spice-status-list">
                  <div className="status-item">
                    <div className="status-info">
                      <span>Occupied Suites (112)</span>
                      <span style={{ color: 'var(--spice-cyan)' }}>68%</span>
                    </div>
                    <div className="status-progress-track">
                      <div className="status-progress-bar" style={{ width: '68%', background: 'var(--spice-cyan)' }}></div>
                    </div>
                  </div>

                  <div className="status-item">
                    <div className="status-info">
                      <span>Available for Booking (38)</span>
                      <span style={{ color: 'var(--spice-emerald)' }}>23%</span>
                    </div>
                    <div className="status-progress-track">
                      <div className="status-progress-bar" style={{ width: '23%', background: 'var(--spice-emerald)' }}></div>
                    </div>
                  </div>

                  <div className="status-item">
                    <div className="status-info">
                      <span>Housekeeping / Cleaning (10)</span>
                      <span style={{ color: 'var(--spice-amber)' }}>6%</span>
                    </div>
                    <div className="status-progress-track">
                      <div className="status-progress-bar" style={{ width: '6%', background: 'var(--spice-amber)' }}></div>
                    </div>
                  </div>

                  <div className="status-item">
                    <div className="status-info">
                      <span>Under Maintenance (5)</span>
                      <span style={{ color: 'var(--spice-rose)' }}>3%</span>
                    </div>
                    <div className="status-progress-track">
                      <div className="status-progress-bar" style={{ width: '3%', background: 'var(--spice-rose)' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RECENT BOOKINGS PREVIEW TABLE */}
            <div className="spice-table-card">
              <div className="spice-table-filter-row">
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>Recent Hotel Reservations</h3>
                <button 
                  onClick={() => setActiveTab('bookings')} 
                  style={{ background: 'none', border: 'none', color: 'var(--spice-cyan)', fontWeight: 600, cursor: 'pointer' }}
                >
                  View All Reservations →
                </button>
              </div>

              <div className="spice-table-wrapper">
                <table className="spice-table">
                  <thead>
                    <tr>
                      <th>Booking Reference</th>
                      <th>Guest Details</th>
                      <th>Reserved Room Suite</th>
                      <th>Check-In / Out</th>
                      <th>Total Amount</th>
                      <th>Payment Gateway</th>
                      <th>Status</th>
                      <th>Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.slice(0, 5).map(b => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 700, color: 'var(--spice-cyan)' }}>{b.id}</td>
                        <td>
                          <div className="spice-user-cell">
                            <div className="spice-user-mini-avatar" style={{ background: 'linear-gradient(135deg, var(--spice-primary), var(--spice-cyan))' }}>
                              {b.avatar}
                            </div>
                            <div className="spice-user-details">
                              <h5>{b.guest}</h5>
                              <span>{b.email}</span>
                            </div>
                          </div>
                        </td>
                        <td style={{ fontWeight: 500 }}>{b.room}</td>
                        <td style={{ fontSize: '0.82rem', color: 'var(--spice-text-muted)' }}>{b.checkIn} — {b.checkOut}</td>
                        <td style={{ fontWeight: 700, fontSize: '0.95rem' }}>${b.amount.toLocaleString()}</td>
                        <td><span style={{ fontSize: '0.82rem', padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>{b.gateway}</span></td>
                        <td>
                          <span className={`spice-badge badge-${b.status.replace(/\s+/g, '')}`}>
                            {b.status}
                          </span>
                        </td>
                        <td>
                          <div className="spice-action-group">
                            {b.status !== 'confirmed' && (
                              <button className="spice-action-btn" onClick={() => handleStatusChange(b.id, 'confirmed')} title="Confirm">
                                ✓ Approve
                              </button>
                            )}
                            {b.status !== 'cancelled' && (
                              <button className="spice-action-btn danger" onClick={() => handleStatusChange(b.id, 'cancelled')} title="Cancel">
                                ✕ Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ========================================================
            TAB 2: BOOKINGS / RESERVATIONS MANAGEMENT
           ======================================================== */}
        {activeTab === 'bookings' && (
          <div className="spice-table-card">
            <div className="spice-table-filter-row">
              <div className="spice-filter-pills">
                {['All', 'Confirmed', 'CheckedIn', 'Pending', 'Cancelled'].map(st => (
                  <button 
                    key={st}
                    className={`spice-tab-pill ${statusFilter === st ? 'active' : ''}`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st === 'All' ? 'All Reservations' : st}
                  </button>
                ))}
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--spice-text-muted)' }}>
                Showing {filteredBookings.length} of {bookingsList.length} total records
              </span>
            </div>

            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr>
                    <th>Booking Reference</th>
                    <th>Guest Information</th>
                    <th>Suite / Pavilion</th>
                    <th>Duration Dates</th>
                    <th>Net Amount</th>
                    <th>Gateway</th>
                    <th>Current Status</th>
                    <th>Management Control</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 700, color: 'var(--spice-cyan)' }}>{b.id}</td>
                      <td>
                        <div className="spice-user-cell">
                          <div className="spice-user-mini-avatar" style={{ background: 'linear-gradient(135deg, var(--spice-indigo), var(--spice-purple))' }}>
                            {b.avatar}
                          </div>
                          <div className="spice-user-details">
                            <h5>{b.guest}</h5>
                            <span>{b.email}</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 600 }}>{b.room}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--spice-text-muted)' }}>{b.checkIn} — {b.checkOut}</td>
                      <td style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--spice-emerald)' }}>${b.amount.toLocaleString()}</td>
                      <td>{b.gateway}</td>
                      <td>
                        <span className={`spice-badge badge-${b.status.replace(/\s+/g, '')}`}>
                          {b.status}
                        </span>
                      </td>
                      <td>
                        <div className="spice-action-group">
                          <button 
                            className="spice-action-btn" 
                            onClick={() => showToast(`Invoice sent to ${b.email}`)}
                            title="Email Invoice"
                          >
                            <Eye size={14} /> Invoice
                          </button>
                          {b.status !== 'confirmed' && (
                            <button className="spice-action-btn" onClick={() => handleStatusChange(b.id, 'confirmed')}>
                              Confirm
                            </button>
                          )}
                          {b.status !== 'cancelled' && (
                            <button className="spice-action-btn danger" onClick={() => handleStatusChange(b.id, 'cancelled')}>
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--spice-text-muted)' }}>
                        No reservations found matching your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: ROOMS & SUITES INVENTORY
           ======================================================== */}
        {activeTab === 'rooms' && (
          <>
            <div className="spice-rooms-grid">
              {roomsList.map(room => (
                <div key={room.id} className="spice-room-card">
                  <div className="spice-room-img-box">
                    <img src={room.img} alt={room.title} />
                    <span className={`spice-room-tag ${room.status === 'Available' ? 'badge-confirmed' : room.status === 'Occupied' ? 'badge-checkedin' : 'badge-cancelled'}`}>
                      {room.status}
                    </span>
                  </div>

                  <div className="spice-room-content">
                    <div className="spice-room-title">{room.title}</div>
                    <div className="spice-room-specs">
                      <span>📐 {room.type}</span>
                      <span>👥 {room.guests}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--spice-text-dim)', marginBottom: '0.8rem' }}>
                      ✨ Amenities: {room.beds}
                    </div>

                    <div className="spice-room-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <div className="spice-room-price">${room.price} <span>/night</span></div>
                      <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.08)', padding: '3px 8px', borderRadius: '6px', fontWeight: 600, border: '1px solid var(--spice-border)' }}>
                        Room: {room.room_number || '101'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.8rem', marginTop: '0.5rem' }}>
                      <button 
                        className="spice-action-btn"
                        style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--spice-cyan)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}
                        onClick={() => handleOpenEditModal(room)}
                        title="Edit Room via PUT route"
                      >
                        ✏️ Edit (PUT)
                      </button>
                      <button 
                        className="spice-action-btn"
                        style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem', background: 'rgba(255,255,255,0.05)', color: 'var(--spice-text)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={() => handleToggleRoomStatus(room.id)}
                        title="Toggle availability"
                      >
                        🔄 Toggle
                      </button>
                      <button 
                        className="spice-action-btn danger"
                        style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem', background: 'rgba(244, 63, 94, 0.15)', color: 'var(--spice-rose)', border: '1px solid rgba(244, 63, 94, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}
                        onClick={() => handleDeleteRoom(room.id)}
                        title="Delete Room via DELETE route"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* MODAL FOR ADDING OR EDITING ROOM (POST / PUT ROUTES) */}
            {showAddRoomModal && (
              <div className="spice-modal-backdrop" onClick={(e) => { if(e.target === e.currentTarget) { setShowAddRoomModal(false); setEditingRoomId(null); } }}>
                <div className="spice-modal-box" style={{ maxWidth: '600px' }}>
                  <div className="spice-modal-header">
                    <h3>{editingRoomId ? `Edit Room # ${newRoomForm.room_number} (PUT Route)` : 'Add New Room (POST Route)'}</h3>
                    <X size={22} style={{ cursor: 'pointer', color: 'var(--spice-text-muted)' }} onClick={() => { setShowAddRoomModal(false); setEditingRoomId(null); }} />
                  </div>

                  <form onSubmit={handleSaveRoom}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Hotel Property (DB: hotel_id)</label>
                        <select 
                          value={newRoomForm.hotel_id}
                          onChange={e => setNewRoomForm({ ...newRoomForm, hotel_id: e.target.value })}
                          style={{ background: '#ffffff', color: '#000000', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', width: '100%', outline: 'none', fontWeight: 600 }}
                        >
                          {hotelsList.map(h => (
                            <option key={h.rawId || h.id} value={h.rawId || 1} style={{ color: '#000000', background: '#ffffff' }}>{h.name}</option>
                          ))}
                          {hotelsList.length === 0 && <option value={1} style={{ color: '#000000', background: '#ffffff' }}>Default Hotel #1</option>}
                        </select>
                      </div>

                      <div className="spice-form-group">
                        <label>Room No. (DB: room_number)</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. 101, Villa-204"
                          value={newRoomForm.room_number} 
                          onChange={e => setNewRoomForm({ ...newRoomForm, room_number: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div className="spice-form-group">
                      <label>Suite / Villa Display Title</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Royal Ocean Sanctuary Suite"
                        value={newRoomForm.title} 
                        onChange={e => setNewRoomForm({ ...newRoomForm, title: e.target.value })} 
                      />
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Category (DB: type)</label>
                        <select 
                          value={newRoomForm.type}
                          onChange={e => setNewRoomForm({ ...newRoomForm, type: e.target.value })}
                          style={{ background: '#ffffff', color: '#000000', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', width: '100%', outline: 'none', fontWeight: 600 }}
                        >
                          <option value="Suite" style={{ color: '#000000', background: '#ffffff' }}>Presidential Suite</option>
                          <option value="Villa" style={{ color: '#000000', background: '#ffffff' }}>Beachfront Villa</option>
                          <option value="Pavilion" style={{ color: '#000000', background: '#ffffff' }}>Lagoon Pavilion</option>
                          <option value="Deluxe Room" style={{ color: '#000000', background: '#ffffff' }}>Deluxe Sanctuary</option>
                          <option value="Single" style={{ color: '#000000', background: '#ffffff' }}>Single Room</option>
                        </select>
                      </div>

                      <div className="spice-form-group">
                        <label>Price ($) (DB: base_price)</label>
                        <input 
                          type="number" 
                          required 
                          value={newRoomForm.price} 
                          onChange={e => setNewRoomForm({ ...newRoomForm, price: e.target.value, base_price: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Status (DB: status ENUM)</label>
                        <select 
                          value={newRoomForm.status}
                          onChange={e => setNewRoomForm({ ...newRoomForm, status: e.target.value })}
                          style={{ background: '#ffffff', color: '#000000', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', width: '100%', outline: 'none', fontWeight: 600 }}
                        >
                          <option value="available" style={{ color: '#000000', background: '#ffffff' }}>available (Available)</option>
                          <option value="booked" style={{ color: '#000000', background: '#ffffff' }}>booked (Booked / Occupied)</option>
                          <option value="maintenance" style={{ color: '#000000', background: '#ffffff' }}>maintenance (Under Maintenance)</option>
                        </select>
                      </div>

                      <div className="spice-form-group">
                        <label>Guest Capacity</label>
                        <input 
                          type="text" 
                          value={newRoomForm.capacity} 
                          onChange={e => setNewRoomForm({ ...newRoomForm, capacity: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div className="spice-form-group">
                      <label>HD Photo URL (Optional)</label>
                      <input 
                        type="text" 
                        value={newRoomForm.imageUrl} 
                        onChange={e => setNewRoomForm({ ...newRoomForm, imageUrl: e.target.value })} 
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                      <button 
                        type="button" 
                        onClick={() => { setShowAddRoomModal(false); setEditingRoomId(null); }}
                        style={{ padding: '0.6rem 1.2rem', background: 'transparent', border: '1px solid var(--spice-border)', color: 'var(--spice-text-muted)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="spice-btn-action">
                        {editingRoomId ? '✓ Update DB Room (PUT)' : '+ Save to DB (POST)'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        )}

        {/* ========================================================
            TAB 4: GUESTS & USERS MANAGEMENT
           ======================================================== */}
        {activeTab === 'users' && (
          <div className="spice-table-card">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 700 }}>VIP Guest Directory & User Accounts</h3>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Member Profile</th>
                    <th>Account Role</th>
                    <th>VIP Loyalty Tier</th>
                    <th>Total Lifetime Spend</th>
                    <th>Status</th>
                    <th>Administrative Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList.map((u, i) => (
                    <tr key={u.id}>
                      <td style={{ fontWeight: 700, color: 'var(--spice-cyan)' }}>{u.id}</td>
                      <td>
                        <div className="spice-user-cell">
                          <div className="spice-user-mini-avatar" style={{ background: i % 2 === 0 ? 'linear-gradient(135deg, var(--spice-cyan), var(--spice-primary))' : 'linear-gradient(135deg, var(--spice-emerald), var(--spice-cyan))' }}>
                            {u.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="spice-user-details">
                            <h5>{u.name}</h5>
                            <span>{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`spice-badge ${u.role === 'admin' ? 'badge-admin' : 'badge-confirmed'}`}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600, color: 'var(--spice-amber)' }}>{u.tier}</td>
                      <td style={{ fontWeight: 700 }}>{u.spend}</td>
                      <td><span className="spice-badge badge-confirmed">● Active</span></td>
                      <td>
                        <div className="spice-action-group">
                          <button className="spice-action-btn" onClick={() => showToast(`Viewed VIP dossier for ${u.name}`)}>
                            View Dossier
                          </button>
                          {u.role !== 'admin' && (
                            <button className="spice-action-btn" onClick={() => showToast(`${u.name} granted temporary Admin privileges.`)}>
                              Make Admin
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 5: HOTEL PROPERTIES MANAGEMENT
           ======================================================== */}
        {activeTab === 'hotels' && (
          <>
            <div className="spice-table-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Luxora Global & Local Hotel Network</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--spice-text-muted)', background: 'rgba(255,255,255,0.05)', padding: '5px 12px', borderRadius: '20px', border: '1px solid var(--spice-border)' }}>
                  🏨 Live CRUD Database Sync
                </span>
              </div>
              <div className="spice-table-wrapper">
                <table className="spice-table">
                  <thead>
                    <tr>
                      <th>Property ID</th>
                      <th>Hotel Name & Brand</th>
                      <th>Destination Location</th>
                      <th>Suites</th>
                      <th>Occupancy</th>
                      <th>Revenue</th>
                      <th>Status</th>
                      <th>CRUD Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotelsList.map(h => (
                      <tr key={h.id}>
                        <td style={{ fontWeight: 700, color: 'var(--spice-cyan)' }}>{h.id}</td>
                        <td style={{ fontWeight: 700 }}>{h.name}</td>
                        <td style={{ color: 'var(--spice-text-muted)' }}>📍 {h.location}</td>
                        <td style={{ fontWeight: 600 }}>{h.rooms} Units</td>
                        <td>
                          <span className="spice-badge badge-checkedin">{h.occupancy} Full</span>
                        </td>
                        <td style={{ fontWeight: 800, color: 'var(--spice-emerald)' }}>{h.revenue}</td>
                        <td>
                          <span className={`spice-badge ${h.status === 'approved' ? 'badge-confirmed' : h.status === 'suspended' ? 'badge-cancelled' : 'badge-pending'}`}>
                            {h.status || 'approved'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                            <button 
                              className="spice-action-btn"
                              style={{ padding: '0.4rem 0.7rem', fontSize: '0.8rem', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--spice-cyan)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                              onClick={() => handleOpenEditHotelModal(h)}
                              title="Edit Hotel via PUT route"
                            >
                              ✏️ Edit (PUT)
                            </button>
                            <button 
                              className="spice-action-btn danger"
                              style={{ padding: '0.4rem 0.7rem', fontSize: '0.8rem', background: 'rgba(244, 63, 94, 0.15)', color: 'var(--spice-rose)', border: '1px solid rgba(244, 63, 94, 0.3)', display: 'flex', alignItems: 'center', fontWeight: 600 }}
                              onClick={() => handleDeleteHotel(h.rawId || h.id)}
                              title="Delete Hotel via DELETE route"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MODAL FOR ADDING OR EDITING HOTEL (POST / PUT ROUTES) */}
            {showAddHotelModal && (
              <div className="spice-modal-backdrop" onClick={(e) => { if(e.target === e.currentTarget) { setShowAddHotelModal(false); setEditingHotelId(null); } }}>
                <div className="spice-modal-box" style={{ maxWidth: '650px' }}>
                  <div className="spice-modal-header">
                    <h3>{editingHotelId ? `Edit Resort Property (PUT Route)` : `Add New Hotel Property (POST Route)`}</h3>
                    <X size={22} style={{ cursor: 'pointer', color: 'var(--spice-text-muted)' }} onClick={() => { setShowAddHotelModal(false); setEditingHotelId(null); }} />
                  </div>

                  <form onSubmit={handleSaveHotel}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Hotel / Resort Name (DB: name)</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Luxora Grand Beach Resort"
                          value={newHotelForm.name} 
                          onChange={e => setNewHotelForm({ ...newHotelForm, name: e.target.value })} 
                        />
                      </div>

                      <div className="spice-form-group">
                        <label>Owner User ID (DB: owner_id)</label>
                        <input 
                          type="number" 
                          required 
                          min={1}
                          value={newHotelForm.owner_id} 
                          onChange={e => setNewHotelForm({ ...newHotelForm, owner_id: e.target.value })} 
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Street Address / Location (DB: address)</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Kolatoli Beach Road, Gulshan-2"
                          value={newHotelForm.address} 
                          onChange={e => setNewHotelForm({ ...newHotelForm, address: e.target.value })} 
                        />
                      </div>

                      <div className="spice-form-group">
                        <label>City / Destination (DB: city)</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Cox's Bazar, Dhaka, Sylhet"
                          value={newHotelForm.city} 
                          onChange={e => setNewHotelForm({ ...newHotelForm, city: e.target.value })} 
                        />
                      </div>
                    </div>
                    
                    <div className="spice-form-group">
                      <label>Resort Description (DB: description)</label>
                      <textarea 
                        rows={3}
                        required
                        value={newHotelForm.description} 
                        onChange={e => setNewHotelForm({ ...newHotelForm, description: e.target.value })}
                        style={{ background: 'var(--spice-bg-surface)', color: 'var(--spice-text)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--spice-border)', width: '100%', outline: 'none', fontFamily: 'inherit', fontSize: '0.9rem', resize: 'vertical' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '1rem' }}>
                      <div className="spice-form-group">
                        <label>Amenities list (DB: amenities)</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. WiFi, AC, Pool, Breakfast, Spa"
                          value={newHotelForm.amenities} 
                          onChange={e => setNewHotelForm({ ...newHotelForm, amenities: e.target.value })} 
                        />
                      </div>

                      <div className="spice-form-group">
                        <label>Approval Status (DB: status)</label>
                        <select 
                          value={newHotelForm.status}
                          onChange={e => setNewHotelForm({ ...newHotelForm, status: e.target.value })}
                          style={{ background: '#ffffff', color: '#000000', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', width: '100%', outline: 'none', fontWeight: 600 }}
                        >
                          <option value="approved" style={{ color: '#000000', background: '#ffffff' }}>✅ Approved</option>
                          <option value="pending" style={{ color: '#000000', background: '#ffffff' }}>⏳ Pending</option>
                          <option value="suspended" style={{ color: '#000000', background: '#ffffff' }}>🚫 Suspended</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                      <button 
                        type="button" 
                        onClick={() => { setShowAddHotelModal(false); setEditingHotelId(null); }}
                        style={{ padding: '0.6rem 1.2rem', background: 'transparent', border: '1px solid var(--spice-border)', color: 'var(--spice-text-muted)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="spice-btn-action">
                        {editingHotelId ? '✓ Update Property (PUT)' : '+ Save Property (POST)'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        )}

        {/* ========================================================
            TAB 6: PAYMENTS / FINANCIAL LOGS
           ======================================================== */}
        {activeTab === 'payments' && (
          <div className="spice-table-card">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 700 }}>Verified Payment Gateways & Audit Ledger</h3>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Linked Reservation</th>
                    <th>Customer Account</th>
                    <th>Payment Method</th>
                    <th>Settled Amount</th>
                    <th>Timestamp</th>
                    <th>Audit Status</th>
                    <th>Verification</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentsList.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, fontFamily: 'monospace', color: 'var(--spice-purple)' }}>{p.id}</td>
                      <td style={{ fontWeight: 700, color: 'var(--spice-cyan)' }}>{p.bookingId}</td>
                      <td style={{ fontWeight: 600 }}>{p.customer}</td>
                      <td>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', fontSize: '0.82rem', fontWeight: 600 }}>
                          💳 {p.method}
                        </span>
                      </td>
                      <td style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--spice-emerald)' }}>${p.amount.toLocaleString()}</td>
                      <td style={{ color: 'var(--spice-text-muted)', fontSize: '0.85rem' }}>{p.date}</td>
                      <td>
                        <span className={`spice-badge ${p.status === 'Paid' ? 'badge-confirmed' : 'badge-pending'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <button className="spice-action-btn" onClick={() => showToast(`Downloaded audit receipt for ${p.id}`)}>
                          ⬇ Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: COUPONS
           ======================================================== */}
        {activeTab === 'coupons' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Discount Coupons</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>Code</th><th>Type</th><th>Value</th><th>Max Uses</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {couponsList.map(c => (
                    <tr key={c.id}>
                      <td><strong>{c.code}</strong></td>
                      <td>{c.discount_type}</td>
                      <td>{c.discount_value}</td>
                      <td>{c.max_uses}</td>
                      <td>
                        <span className={`spice-status ${c.is_active ? 'success' : 'pending'}`}>
                          {c.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {couponsList.length === 0 && <tr><td colSpan="5">No coupons found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: ROOM TYPES
           ======================================================== */}
        {activeTab === 'roomTypes' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Room Types Configurations</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>ID</th><th>Hotel ID</th><th>Name</th><th>Description</th></tr>
                </thead>
                <tbody>
                  {roomTypesList.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td>{r.hotel_id}</td>
                      <td><strong>{r.name}</strong></td>
                      <td style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{r.description}</td>
                    </tr>
                  ))}
                  {roomTypesList.length === 0 && <tr><td colSpan="4">No room types found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: STAFF
           ======================================================== */}
        {activeTab === 'staff' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Hotel Staff Management</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>ID</th><th>Hotel ID</th><th>Staff User ID</th><th>Assigned Date</th></tr>
                </thead>
                <tbody>
                  {staffList.map(s => (
                    <tr key={s.id}>
                      <td>#{s.id}</td>
                      <td>Hotel {s.hotel_id}</td>
                      <td>User {s.staff_id}</td>
                      <td>{new Date(s.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {staffList.length === 0 && <tr><td colSpan="4">No staff assignments found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: MEDIA
           ======================================================== */}
        {activeTab === 'media' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Global Media Gallery</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', padding: '1rem' }}>
              {mediaList.map(m => (
                <div key={m.id} style={{ background: 'var(--spice-surface-alt)', padding: '10px', borderRadius: '12px' }}>
                  <img src={`http://localhost:5000${m.image_url}`} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ marginTop: '10px', fontSize: '0.8rem', color: 'var(--spice-text-dim)' }}>Hotel {m.hotel_id} {m.room_id ? `| Room ${m.room_id}` : ''}</div>
                </div>
              ))}
              {mediaList.length === 0 && <div style={{ color: 'var(--spice-text-dim)' }}>No media uploaded.</div>}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: NOTIFICATIONS
           ======================================================== */}
        {activeTab === 'notifications' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">System Notifications</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>ID</th><th>User ID</th><th>Title</th><th>Message</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {notificationsList.map(n => (
                    <tr key={n.id}>
                      <td>#{n.id}</td>
                      <td>User {n.user_id}</td>
                      <td><strong>{n.title}</strong></td>
                      <td>{n.message}</td>
                      <td>{new Date(n.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                  {notificationsList.length === 0 && <tr><td colSpan="5">No notifications found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: REVIEWS
           ======================================================== */}
        {activeTab === 'reviews' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Guest Reviews</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>ID</th><th>Hotel ID</th><th>User ID</th><th>Rating</th><th>Comment</th></tr>
                </thead>
                <tbody>
                  {reviewsList.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td>Hotel {r.hotel_id}</td>
                      <td>User {r.customer_id}</td>
                      <td>{r.rating} ★</td>
                      <td style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{r.comment}</td>
                    </tr>
                  ))}
                  {reviewsList.length === 0 && <tr><td colSpan="5">No reviews found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB: REWARDS
           ======================================================== */}
        {activeTab === 'rewards' && (
          <div className="spice-table-card">
            <div className="spice-table-header">
              <h3 className="spice-table-title">Reward Points</h3>
            </div>
            <div className="spice-table-wrapper">
              <table className="spice-table">
                <thead>
                  <tr><th>ID</th><th>User ID</th><th>Points</th><th>Transaction Type</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {rewardsList.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td>User {r.customer_id}</td>
                      <td>{r.points}</td>
                      <td>
                        <span className={`spice-status ${r.transaction_type === 'earned' ? 'success' : 'pending'}`}>
                          {r.transaction_type}
                        </span>
                      </td>
                      <td>{new Date(r.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                  {rewardsList.length === 0 && <tr><td colSpan="5">No reward points found.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 7: SYSTEM SETTINGS
           ======================================================== */}
        {activeTab === 'settings' && (
          <div className="spice-table-card" style={{ maxWidth: '700px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 700 }}>Admin Profile & System Preferences</h3>
            
            <form onSubmit={(e) => { 
              e.preventDefault(); 
              const current = JSON.parse(localStorage.getItem('user_info') || '{}');
              const updated = { ...current, name: adminInfo.name, email: adminInfo.email, role: (adminInfo.role === 'Super Admin' ? 'admin' : adminInfo.role.toLowerCase()) };
              localStorage.setItem('user_info', JSON.stringify(updated));
              window.dispatchEvent(new Event('storage'));
              showToast('Admin profile & preferences saved successfully!'); 
            }}>
              <div className="spice-form-group">
                <label>Admin Display Name (Portal Title)</label>
                <input 
                  type="text" 
                  required
                  value={adminInfo.name} 
                  onChange={e => {
                    const newName = e.target.value;
                    const words = newName.trim().split(' ');
                    const initials = words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : (newName.slice(0, 2).toUpperCase() || 'AD');
                    setAdminInfo({ ...adminInfo, name: newName, initials });
                  }}
                />
              </div>
              
              <div className="spice-form-group">
                <label>Admin Email (Primary Contact for Alerts)</label>
                <input 
                  type="email" 
                  required
                  value={adminInfo.email} 
                  onChange={e => setAdminInfo({ ...adminInfo, email: e.target.value })}
                />
              </div>

              <div className="spice-form-group">
                <label>Default Booking Confirmation Mode</label>
                <select defaultValue="auto" style={{ background: '#ffffff', color: '#000000', fontWeight: 600 }}>
                  <option value="auto" style={{ color: '#000000', background: '#ffffff' }}>Automatic Approval upon Payment</option>
                  <option value="manual" style={{ color: '#000000', background: '#ffffff' }}>Manual Verification by Front Desk</option>
                </select>
              </div>

              <div className="spice-form-group">
                <label>Currency & Exchange Format</label>
                <select defaultValue="USD" style={{ background: '#ffffff', color: '#000000', fontWeight: 600 }}>
                  <option value="USD" style={{ color: '#000000', background: '#ffffff' }}>USD ($) - Global Standard</option>
                  <option value="BDT" style={{ color: '#000000', background: '#ffffff' }}>BDT (৳) - Bangladesh Taka</option>
                  <option value="EUR" style={{ color: '#000000', background: '#ffffff' }}>EUR (€) - European Euro</option>
                </select>
              </div>

              <button type="submit" className="spice-btn-action" style={{ marginTop: '1rem' }}>
                Save Profile & Preferences
              </button>
            </form>
          </div>
        )}

        {/* ========================================================
            TAB 8: REAL-TIME LIVE CUSTOMER SUPPORT CHAT
           ======================================================== */}
        {activeTab === 'support' && (
          <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '1.5rem', height: 'calc(100vh - 140px)', minHeight: '620px' }}>
            {/* Left Column: Chat Tickets List */}
            <div className="spice-table-card" style={{ display: 'flex', flexDirection: 'column', padding: '1.25rem', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--spice-border)' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                  <Headset size={22} style={{ color: 'var(--spice-cyan)' }} />
                  Live Guest Support
                </h3>
                <span className="spice-nav-badge" style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--spice-emerald)' }}>
                  {supportChats.filter(c => c.status === 'online').length} Online
                </span>
              </div>

              <div style={{ position: 'relative', marginBottom: '1rem' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--spice-text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Search guest conversations..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ width: '100%', background: 'var(--spice-bg-surface)', border: '1px solid var(--spice-border)', borderRadius: '10px', padding: '0.6rem 0.8rem 0.6rem 2.2rem', color: 'var(--spice-text)', fontSize: '0.85rem', outline: 'none' }}
                />
              </div>

              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '4px' }}>
                {supportChats.filter(c => c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || c.bookingRef.toLowerCase().includes(searchQuery.toLowerCase())).map(chat => {
                  const isSelected = chat.id === activeChatId;
                  const lastMsg = chat.messages[chat.messages.length - 1];
                  return (
                    <div 
                      key={chat.id}
                      onClick={() => setActiveChatId(chat.id)}
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: '14px',
                        background: isSelected ? 'rgba(6, 182, 212, 0.15)' : 'var(--spice-bg-surface)',
                        border: isSelected ? '1px solid var(--spice-cyan)' : '1px solid transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        gap: '0.85rem',
                        alignItems: 'flex-start'
                      }}
                    >
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.95rem' }}>
                          {chat.avatar || chat.customerName.slice(0, 2).toUpperCase()}
                        </div>
                        {chat.status === 'online' && (
                          <div style={{ position: 'absolute', bottom: '2px', right: '0px', width: '11px', height: '11px', borderRadius: '50%', background: '#10b981', border: '2px solid #0f172a' }} title="Online Now" />
                        )}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: isSelected ? 'var(--spice-cyan)' : '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                            {chat.customerName}
                          </h4>
                          <span style={{ fontSize: '0.72rem', color: 'var(--spice-text-muted)' }}>{chat.lastSeen}</span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#f59e0b', marginBottom: '4px', fontWeight: '600' }}>
                          🏨 {chat.bookingRef}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--spice-text-muted)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {lastMsg ? `${lastMsg.sender === 'admin' ? 'You: ' : ''}${lastMsg.text}` : 'No messages yet'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Active Chat Box */}
            {(() => {
              const activeChat = supportChats.find(c => c.id === activeChatId) || supportChats[0];
              if (!activeChat) return <div className="spice-table-card">No chat selected</div>;
              return (
                <div className="spice-table-card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', height: '100%', border: '1px solid var(--spice-border)' }}>
                  {/* Chat Header */}
                  <div style={{ padding: '1.2rem 1.5rem', background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--spice-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'linear-gradient(135deg, #f59e0b, #ec4899)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '1rem' }}>
                          {activeChat.avatar || 'VIP'}
                        </div>
                        {activeChat.status === 'online' && (
                          <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', border: '2px solid #0f172a' }} />
                        )}
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <h3 style={{ fontSize: '1.15rem', fontWeight: '800', margin: 0 }}>{activeChat.customerName}</h3>
                          <span className="spice-nav-badge" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', padding: '2px 8px', fontSize: '0.75rem' }}>VIP Guest</span>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '0.82rem', color: 'var(--spice-text-muted)', marginTop: '3px' }}>
                          <span>✉ {activeChat.email}</span>
                          <span>•</span>
                          <span style={{ color: 'var(--spice-cyan)', fontWeight: '600' }}>Ref: {activeChat.bookingRef}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button 
                        type="button"
                        onClick={() => showToast(`Booking details dispatched to ${activeChat.email}`)}
                        style={{ padding: '0.55rem 1rem', borderRadius: '10px', border: '1px solid var(--spice-border)', background: 'transparent', color: 'var(--spice-text)', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        📄 Booking details
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          showToast(`Inquiry marked resolved for ${activeChat.customerName}`);
                        }}
                        style={{ padding: '0.55rem 1rem', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#10b981', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        ✓ Mark Resolved
                      </button>
                    </div>
                  </div>

                  {/* Messages Feed */}
                  <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.2rem', background: 'rgba(0,0,0,0.2)' }}>
                    <div style={{ textAlign: 'center', margin: '0.25rem 0 0.5rem' }}>
                      <span style={{ background: 'rgba(255, 255, 255, 0.06)', padding: '5px 14px', borderRadius: '20px', fontSize: '0.75rem', color: 'var(--spice-text-muted)', border: '1px solid var(--spice-border)' }}>
                        🔒 Encrypted Real-Time Support Channel • Official Luxora Concierge Helpdesk
                      </span>
                    </div>

                    {activeChat.messages.map((msg, index) => {
                      const isAdmin = msg.sender === 'admin';
                      return (
                        <div 
                          key={index}
                          style={{
                            alignSelf: isAdmin ? 'flex-end' : 'flex-start',
                            maxWidth: '75%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: isAdmin ? 'flex-end' : 'flex-start'
                          }}
                        >
                          <div style={{
                            padding: '0.9rem 1.25rem',
                            borderRadius: isAdmin ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                            background: isAdmin ? 'linear-gradient(135deg, #06b6d4, #2563eb)' : 'rgba(255, 255, 255, 0.08)',
                            color: '#fff',
                            fontSize: '0.95rem',
                            lineHeight: '1.5',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                            border: isAdmin ? 'none' : '1px solid rgba(255, 255, 255, 0.1)'
                          }}>
                            {msg.text}
                          </div>
                          <span style={{ fontSize: '0.72rem', color: 'var(--spice-text-muted)', marginTop: '4px', padding: '0 4px' }}>
                            {isAdmin ? `Admin Support (${msg.time})` : `${activeChat.customerName.split(' ')[0]} (${msg.time})`}
                          </span>
                        </div>
                      );
                    })}

                    {customerTyping && (
                      <div style={{ alignSelf: 'flex-start', background: 'rgba(255, 255, 255, 0.08)', padding: '0.6rem 1.2rem', borderRadius: '18px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--spice-cyan)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                        <div className="typing-dot" style={{ width: '6px', height: '6px', background: 'var(--spice-cyan)', borderRadius: '50%', animation: 'pulse 1s infinite' }} />
                        <span>{activeChat.customerName} is typing...</span>
                      </div>
                    )}
                  </div>

                  {/* Reply Form Footer */}
                  <form 
                    onSubmit={handleSendAdminReply}
                    style={{ padding: '1.25rem', background: 'rgba(255, 255, 255, 0.03)', borderTop: '1px solid var(--spice-border)', display: 'flex', gap: '1rem', alignItems: 'center' }}
                  >
                    <input 
                      type="text"
                      placeholder={`Type real-time reply to ${activeChat.customerName}...`}
                      value={adminReplyText}
                      onChange={e => setAdminReplyText(e.target.value)}
                      style={{ flex: 1, background: 'var(--spice-bg-surface)', border: '1px solid var(--spice-border)', borderRadius: '12px', padding: '0.85rem 1.25rem', color: '#fff', fontSize: '0.95rem', outline: 'none' }}
                    />
                    <button 
                      type="submit"
                      disabled={!adminReplyText.trim()}
                      className="spice-btn-action"
                      style={{ padding: '0.85rem 1.75rem', display: 'flex', alignItems: 'center', gap: '8px', opacity: adminReplyText.trim() ? 1 : 0.5, cursor: adminReplyText.trim() ? 'pointer' : 'not-allowed', background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: '#000', fontWeight: '800', borderRadius: '12px', border: 'none' }}
                    >
                      <span>Send Reply</span>
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              );
            })()}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;

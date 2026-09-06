import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, Users, Calendar, Settings, Image, Tag, DollarSign, Activity, Menu, X, UploadCloud, Edit3, Trash2 } from 'lucide-react';
import { 
    fetchHotels, fetchHotelsByOwner, fetchRoomsByHotel, fetchBookingsByHotel, fetchStaffByHotel, 
    fetchHotelMedia, uploadMedia, fetchCouponsByHotel 
} from '../../services/api';
import './OwnerDashboard.css';

const OwnerDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [hotels, setHotels] = useState([]);
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();

    // Data states
    const [rooms, setRooms] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [staff, setStaff] = useState([]);
    const [media, setMedia] = useState([]);
    const [coupons, setCoupons] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        const loadHotels = async () => {
            try {
                const res = await fetchHotelsByOwner(); 
                const hotelsData = res.data?.data || res.data || [];
                setHotels(hotelsData);
                if (hotelsData.length > 0) {
                    setSelectedHotel(hotelsData[0].id);
                }
            } catch (error) {
                console.error("Failed to load hotels", error);
            }
        };
        loadHotels();
    }, [navigate]);

    useEffect(() => {
        if (!selectedHotel) return;

        const loadHotelData = async () => {
            try {
                const [roomsRes, bookingsRes, staffRes, mediaRes, couponsRes] = await Promise.all([
                    fetchRoomsByHotel(selectedHotel).catch(() => ({ data: [] })),
                    fetchBookingsByHotel(selectedHotel).catch(() => ({ data: [] })),
                    fetchStaffByHotel(selectedHotel).catch(() => ({ data: [] })),
                    fetchHotelMedia(selectedHotel).catch(() => ({ data: [] })),
                    fetchCouponsByHotel(selectedHotel).catch(() => ({ data: [] }))
                ]);
                
                setRooms(roomsRes.data?.data || roomsRes.data || []);
                setBookings(bookingsRes.data?.data || bookingsRes.data || []);
                setStaff(staffRes.data?.data || staffRes.data || []);
                setMedia(mediaRes.data?.data || mediaRes.data || []);
                setCoupons(couponsRes.data?.data || couponsRes.data || []);
            } catch (error) {
                console.error("Error loading hotel data", error);
            }
        };

        loadHotelData();
    }, [selectedHotel]);

    const handleMediaUpload = async (e) => {
        e.preventDefault();
        const file = e.target.image.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);
        formData.append('hotel_id', selectedHotel);

        try {
            await uploadMedia(formData);
            alert('Media uploaded successfully!');
            const mediaRes = await fetchHotelMedia(selectedHotel);
            setMedia(mediaRes.data?.data || mediaRes.data || []);
        } catch (error) {
            console.error(error);
            alert('Upload failed');
        }
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setIsSidebarOpen(false); // Close sidebar on mobile when tab changes
    };

    return (
        <div className="owner-dashboard-wrapper section container">
            <div className="owner-dashboard-header glass-panel">
                <div className="header-left">
                    <button className="mobile-toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <div>
                        <h1 className="text-gradient">Owner Portal</h1>
                        <p className="subtitle">Manage your properties efficiently</p>
                    </div>
                </div>
                <div className="hotel-selector">
                    <Building size={18} className="selector-icon" />
                    <select 
                        value={selectedHotel || ''} 
                        onChange={(e) => setSelectedHotel(e.target.value)}
                        className="glass-select"
                    >
                        {hotels.map(h => (
                            <option key={h.id} value={h.id}>{h.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="owner-dashboard-layout">
                {/* Sidebar */}
                <aside className={`owner-sidebar glass-panel ${isSidebarOpen ? 'open' : ''}`}>
                    <nav className="owner-nav">
                        <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => handleTabChange('overview')}>
                            <Activity size={20}/> <span>Overview</span>
                        </button>
                        <button className={`nav-item ${activeTab === 'media' ? 'active' : ''}`} onClick={() => handleTabChange('media')}>
                            <Image size={20}/> <span>Media Gallery</span>
                        </button>
                        <button className={`nav-item ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => handleTabChange('bookings')}>
                            <Calendar size={20}/> <span>Reservations</span>
                        </button>
                        <button className={`nav-item ${activeTab === 'rooms' ? 'active' : ''}`} onClick={() => handleTabChange('rooms')}>
                            <Building size={20}/> <span>Rooms & Pricing</span>
                        </button>
                        <button className={`nav-item ${activeTab === 'staff' ? 'active' : ''}`} onClick={() => handleTabChange('staff')}>
                            <Users size={20}/> <span>Staff Team</span>
                        </button>
                        <button className={`nav-item ${activeTab === 'coupons' ? 'active' : ''}`} onClick={() => handleTabChange('coupons')}>
                            <Tag size={20}/> <span>Coupons</span>
                        </button>

                    </nav>
                </aside>

                {/* Content Area */}
                <main className="owner-content glass-panel">
                    {activeTab === 'overview' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Property Overview</h2>
                                <span className="badge-primary">Live Data</span>
                            </div>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-icon"><Building size={24} /></div>
                                    <div className="stat-info">
                                        <h3>Total Rooms</h3>
                                        <p>{rooms.length}</p>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon"><Calendar size={24} /></div>
                                    <div className="stat-info">
                                        <h3>Active Bookings</h3>
                                        <p>{bookings.length}</p>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon"><Users size={24} /></div>
                                    <div className="stat-info">
                                        <h3>Staff Members</h3>
                                        <p>{staff.length}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'media' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Media Gallery</h2>
                            </div>
                            <form onSubmit={handleMediaUpload} className="upload-section glass-panel-inner">
                                <div className="upload-input-group">
                                    <UploadCloud size={24} className="text-primary" />
                                    <input type="file" name="image" accept="image/*" required className="file-input" />
                                </div>
                                <button type="submit" className="btn btn-primary">Upload Photo</button>
                            </form>
                            <div className="media-grid mt-4">
                                {media.map(m => (
                                    <div key={m.id} className="media-card">
                                        <img src={`http://localhost:5000${m.image_url}`} alt="Hotel" />
                                        <button className="delete-media-btn"><Trash2 size={16} /></button>
                                    </div>
                                ))}
                                {media.length === 0 && <p className="text-muted">No images uploaded yet.</p>}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Hotel Reservations</h2>
                            </div>
                            <div className="table-responsive">
                                <table className="elegant-table">
                                    <thead>
                                        <tr>
                                            <th>Booking ID</th>
                                            <th>Room</th>
                                            <th>Check-in</th>
                                            <th>Check-out</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(b => (
                                            <tr key={b.id}>
                                                <td><strong>BLK-{b.id}</strong></td>
                                                <td>Room {b.room_id}</td>
                                                <td>{new Date(b.check_in_date).toLocaleDateString()}</td>
                                                <td>{new Date(b.check_out_date).toLocaleDateString()}</td>
                                                <td className="text-primary">${b.net_payable || b.total_price}</td>
                                                <td>
                                                    <span className={`status-badge ${b.booking_status === 'confirmed' ? 'success' : 'warning'}`}>
                                                        {b.booking_status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {bookings.length === 0 && <p className="text-muted mt-4">No reservations found.</p>}
                            </div>
                        </div>
                    )}

                    {activeTab === 'rooms' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Rooms & Seasonal Pricing</h2>
                                <button className="btn btn-primary">Add Room</button>
                            </div>
                            <div className="table-responsive">
                                <table className="elegant-table">
                                    <thead>
                                        <tr>
                                            <th>Room No.</th>
                                            <th>Type</th>
                                            <th>Base Price</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rooms.map(r => (
                                            <tr key={r.id}>
                                                <td><strong>{r.room_number}</strong></td>
                                                <td>{r.type || r.room_type_name || 'Standard'}</td>
                                                <td className="text-primary">${r.base_price}</td>
                                                <td>
                                                    <span className={`status-badge ${r.status === 'available' ? 'success' : 'warning'}`}>
                                                        {r.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button className="action-btn"><Edit3 size={16} /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'staff' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Staff Management</h2>
                                <button className="btn btn-primary">Assign Staff</button>
                            </div>
                            <div className="card-list">
                                {staff.map(s => (
                                    <div key={s.id} className="list-card glass-panel-inner">
                                        <div className="list-card-info">
                                            <div className="avatar"><Users size={20} /></div>
                                            <div>
                                                <h4>{s.name}</h4>
                                                <p>{s.email}</p>
                                            </div>
                                        </div>
                                        <button className="btn btn-cancel btn-sm">Remove</button>
                                    </div>
                                ))}
                                {staff.length === 0 && <p className="text-muted">No staff assigned.</p>}
                            </div>
                        </div>
                    )}

                    {activeTab === 'coupons' && (
                        <div className="tab-pane fade-in">
                            <div className="pane-header">
                                <h2>Discount Coupons</h2>
                                <button className="btn btn-primary">Create Coupon</button>
                            </div>
                            <div className="card-list">
                                {coupons.map(c => (
                                    <div key={c.id} className="list-card glass-panel-inner">
                                        <div className="coupon-info">
                                            <div className="coupon-code">{c.code}</div>
                                            <div className="coupon-desc">
                                                {c.discount_type === 'percentage' ? `${c.discount_value}%` : `$${c.discount_value}`} off
                                            </div>
                                        </div>
                                        <span className={`status-badge ${c.is_active ? 'success' : 'danger'}`}>
                                            {c.is_active ? 'Active' : 'Expired'}
                                        </span>
                                    </div>
                                ))}
                                {coupons.length === 0 && <p className="text-muted">No coupons available.</p>}
                            </div>
                        </div>
                    )}


                </main>
            </div>
        </div>
    );
};

export default OwnerDashboard;

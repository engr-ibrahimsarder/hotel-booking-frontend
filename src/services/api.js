import axios from 'axios';

// Create an Axios instance
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Updated base URL
});

// Interceptor to add authorization token if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ==========================================
// 1. Auth API
// ==========================================
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const verifyEmail = (data) => API.post('/auth/verify-otp', data);

// ==========================================
// 2. Users API
// ==========================================
export const getMyProfile = () => API.get('/users/profile');
export const updateMyProfile = (data) => API.put('/users/profile', data);

// ==========================================
// 3. Hotels API
// ==========================================
export const fetchHotels = () => API.get('/hotels');
export const fetchHotelDetails = (id) => API.get(`/hotels/${id}`);
export const fetchMyHotels = () => API.get('/hotels/owner/my-hotels'); // Requires Hotel Owner role
export const createHotel = (data) => API.post('/hotels', data);

// ==========================================
// 4. Rooms & Room Types (Nested under Hotels)
// ==========================================
export const fetchRoomTypes = (hotelId) => API.get(`/hotels/${hotelId}/room-types`);
export const createRoomType = (hotelId, data) => API.post(`/hotels/${hotelId}/room-types`, data);
export const fetchRooms = (hotelId) => API.get(`/hotels/${hotelId}/rooms`);
export const createRoom = (hotelId, data) => API.post(`/hotels/${hotelId}/rooms`, data);

// ==========================================
// 5. Media & Coupons (Nested under Hotels)
// ==========================================
export const fetchHotelMedia = (hotelId) => API.get(`/hotels/${hotelId}/media`);
export const createHotelMedia = (hotelId, data) => API.post(`/hotels/${hotelId}/media`, data);
export const fetchHotelCoupons = (hotelId) => API.get(`/hotels/${hotelId}/coupons`);
export const createHotelCoupon = (hotelId, data) => API.post(`/hotels/${hotelId}/coupons`, data);
export const validateCoupon = (hotelId, data) => API.post(`/hotels/${hotelId}/coupons/validate`, data);

// ==========================================
// 6. Bookings API
// ==========================================
export const createBooking = (data) => API.post('/bookings', data);
export const fetchMyBookings = () => API.get('/bookings/my-bookings');
export const fetchHotelBookings = (hotelId) => API.get(`/hotels/${hotelId}/bookings`); // For owners/staff
export const updateBookingStatus = (id, data) => API.patch(`/bookings/${id}/status`, data);

// ==========================================
// 7. Payments API
// ==========================================
export const processPayment = (data) => API.post('/payments', data);

// ==========================================
// 8. Reviews API
// ==========================================
export const submitReview = (data) => API.post('/reviews', data);
export const fetchHotelReviews = (hotelId) => API.get(`/hotels/${hotelId}/reviews`); // Public
export const fetchMyReviews = () => API.get('/reviews/my-reviews');

// ==========================================
// 9. Notifications API
// ==========================================
export const fetchMyNotifications = () => API.get('/notifications');
export const markNotificationRead = (id) => API.patch(`/notifications/${id}/read`);
export const markAllNotificationsRead = () => API.patch('/notifications/read-all');

// ==========================================
// 10. Rewards API
// ==========================================
export const fetchRewardBalance = () => API.get('/rewards/balance');
export const fetchRewardHistory = () => API.get('/rewards/history');

// ==========================================
// 11. Staff & Admin API
// ==========================================
export const assignStaff = (hotelId, data) => API.post(`/hotels/${hotelId}/staff`, data);
export const fetchAdminHotels = () => API.get('/admin/hotels'); // Admin only
export const updateHotelStatus = (id, data) => API.patch(`/admin/hotels/${id}/status`, data);

// ==========================================
// 12. Missing Admin Dashboard Endpoints
// ==========================================
export const fetchAllUsers = () => API.get('/users');
export const fetchAllBookings = () => API.get('/admin/bookings');
export const fetchAllPayments = () => API.get('/admin/payments');
export const fetchAllRooms = () => API.get('/admin/rooms');
export const fetchAllRoomTypes = () => API.get('/admin/room-types');
export const fetchAllStaff = () => API.get('/admin/staff');
export const fetchAllMedia = () => API.get('/admin/media');
export const fetchAllNotifications = () => API.get('/admin/notifications');
export const fetchAllRewards = () => API.get('/admin/rewards');
export const fetchAllReviews = () => API.get('/admin/reviews');
export const fetchAllCoupons = () => API.get('/admin/coupons');
export const updateRoom = (id, data) => API.put(`/rooms/${id}`, data);
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);
export const updateHotel = (id, data) => API.put(`/hotels/${id}`, data);
export const deleteHotel = (id) => API.delete(`/hotels/${id}`);
export const updateBooking = (id, data) => API.put(`/bookings/${id}`, data);

// ==========================================
// 13. Missing Owner Dashboard Endpoints
// ==========================================
export const fetchHotelsByOwner = (ownerId) => API.get(`/owner/${ownerId}/hotels`);
export const fetchRoomsByHotel = (hotelId) => API.get(`/hotels/${hotelId}/rooms`);
export const fetchBookingsByHotel = (hotelId) => API.get(`/hotels/${hotelId}/bookings`);
export const fetchStaffByHotel = (hotelId) => API.get(`/hotels/${hotelId}/staff`);
export const uploadMedia = (data) => API.post('/media/upload', data);
export const fetchCouponsByHotel = (hotelId) => API.get(`/hotels/${hotelId}/coupons`);

// ==========================================
// 14. Missing Global Endpoints
// ==========================================
export const fetchReviews = () => API.get('/admin/reviews');

export default API;

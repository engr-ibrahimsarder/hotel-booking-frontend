import axios from 'axios';

// Create an Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://hotel-booking-backend-nu-one.vercel.app/api', // Adjust base URL via VITE_API_URL env var or fallback
});

// Interceptor to add authorization token if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// User API endpoints
export const loginUser = (formData) => API.post('/users/login', formData);
export const registerUser = (formData) => API.post('/users', formData);
export const fetchAllUsers = () => API.get('/users');
export const fetchUserDetails = (id) => API.get(`/users/${id}`);
export const updateUserProfile = (id, userData) => API.put(`/users/${id}`, userData);
export const deleteUser = (id) => API.delete(`/users/${id}`);

// Hotel API endpoints
export const fetchHotels = () => API.get('/hotels');
export const fetchHotelsByOwner = (ownerId) => API.get(`/hotels/owner/${ownerId}`);
export const fetchHotelDetails = (id) => API.get(`/hotels/${id}`);
export const createHotel = (hotelData) => API.post('/hotels', hotelData);
export const updateHotel = (id, hotelData) => API.put(`/hotels/${id}`, hotelData);
export const deleteHotel = (id) => API.delete(`/hotels/${id}`);

// Room API endpoints
export const fetchAllRooms = () => API.get('/rooms');
export const fetchRoomById = (id) => API.get(`/rooms/${id}`);
export const fetchRoomsByHotel = (hotelId) => API.get(`/rooms/hotel/${hotelId}`);
export const createRoom = (roomData) => API.post('/rooms', roomData);
export const updateRoom = (id, roomData) => API.put(`/rooms/${id}`, roomData);
export const deleteRoom = (id) => API.delete(`/rooms/${id}`);

// Booking API endpoints
export const createBooking = (bookingData) => API.post('/bookings', bookingData);
export const fetchBookingById = (id) => API.get(`/bookings/${id}`);
export const fetchUserBookings = (userId) => API.get(`/bookings/user/${userId}`);
export const fetchBookingsByHotel = (hotelId) => API.get(`/bookings/hotel/${hotelId}`);
export const fetchBookingsByRoom = (roomId) => API.get(`/bookings/room/${roomId}`);
export const fetchAllBookings = () => API.get('/bookings');
export const updateBooking = (id, bookingData) => API.put(`/bookings/${id}`, bookingData);
export const deleteBooking = (id) => API.delete(`/bookings/${id}`);

// Payment API endpoints
export const initiateSSLCommerz = (paymentData) => API.post('/payments/initiate-sslcommerz', paymentData);
export const createPayment = (paymentData) => API.post('/payments', paymentData);
export const fetchPaymentById = (id) => API.get(`/payments/${id}`);
export const fetchAllPayments = () => API.get('/payments');
export const updatePayment = (id, paymentData) => API.put(`/payments/${id}`, paymentData);
export const deletePayment = (id) => API.delete(`/payments/${id}`);

// Review API endpoints
export const createReview = (reviewData) => API.post('/reviews', reviewData);
export const fetchReviews = () => API.get('/reviews');
export const fetchReviewById = (id) => API.get(`/reviews/${id}`);
export const updateReview = (id, reviewData) => API.put(`/reviews/${id}`, reviewData);
export const deleteReview = (id) => API.delete(`/reviews/${id}`);

// Subscription API endpoints
export const fetchSubscriptions = () => API.get('/subscriptions');
export const fetchSubscriptionById = (id) => API.get(`/subscriptions/${id}`);
export const createSubscription = (data) => API.post('/subscriptions', data);
export const updateSubscription = (id, data) => API.put(`/subscriptions/${id}`, data);
export const deleteSubscription = (id) => API.delete(`/subscriptions/${id}`);

// Staff API endpoints
export const addStaff = (data) => API.post('/staff', data);
export const fetchStaffByHotel = (hotelId) => API.get(`/staff/hotel/${hotelId}`);
export const removeStaff = (id) => API.delete(`/staff/${id}`);

// Seasonal Pricing API endpoints
export const createPricing = (data) => API.post('/seasonal-pricing', data);
export const fetchPricingByHotel = (hotelId) => API.get(`/seasonal-pricing/hotel/${hotelId}`);
export const fetchActivePricing = (hotelId, roomType, date) => API.get(`/seasonal-pricing/active?hotelId=${hotelId}&roomType=${roomType}&date=${date}`);
export const updatePricing = (id, data) => API.put(`/seasonal-pricing/${id}`, data);
export const deletePricing = (id) => API.delete(`/seasonal-pricing/${id}`);

// Media Gallery API endpoints
export const uploadMedia = (formData) => API.post('/media/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const fetchHotelMedia = (hotelId) => API.get(`/media/hotel/${hotelId}`);
export const fetchRoomMedia = (roomId) => API.get(`/media/room/${roomId}`);
export const deleteMedia = (id) => API.delete(`/media/${id}`);

// Coupon API endpoints
export const fetchCoupons = () => API.get('/coupons');
export const fetchCouponsByHotel = (hotelId) => API.get(`/coupons/hotel/${hotelId}`);
export const createCoupon = (data) => API.post('/coupons', data);
export const validateCoupon = (data) => API.post('/coupons/validate', data);
export const updateCoupon = (id, data) => API.put(`/coupons/${id}`, data);
export const deleteCoupon = (id) => API.delete(`/coupons/${id}`);

// Notification API endpoints
export const fetchUserNotifications = (userId) => API.get(`/notifications/user/${userId}`);
export const fetchUnreadCount = (userId) => API.get(`/notifications/user/${userId}/unread`);
export const markNotificationAsRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllNotificationsAsRead = (userId) => API.put(`/notifications/user/${userId}/read-all`);

export default API;

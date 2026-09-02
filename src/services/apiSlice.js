import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Hotel', 'Room', 'RoomType', 'Booking', 'Review', 'Notification', 'Reward', 'Coupon', 'Media', 'Staff'],
  endpoints: (builder) => ({
    // ================== AUTH ==================
    registerUser: builder.mutation({
      query: (data) => ({ url: '/auth/register', method: 'POST', body: data }),
    }),
    loginUser: builder.mutation({
      query: (data) => ({ url: '/auth/login', method: 'POST', body: data }),
    }),
    verifyEmail: builder.mutation({
      query: (data) => ({ url: '/auth/verify-otp', method: 'POST', body: data }),
    }),
    
    // ================== USERS ==================
    getMyProfile: builder.query({
      query: () => '/users/profile',
      providesTags: ['User'],
    }),
    updateMyProfile: builder.mutation({
      query: (data) => ({ url: '/users/profile', method: 'PUT', body: data }),
      invalidatesTags: ['User'],
    }),
    
    // ================== HOTELS ==================
    fetchHotels: builder.query({
      query: () => '/hotels',
      providesTags: ['Hotel'],
    }),
    fetchHotelDetails: builder.query({
      query: (id) => `/hotels/${id}`,
      providesTags: ['Hotel', 'Room', 'Review', 'Media'],
    }),
    fetchMyHotels: builder.query({
      query: () => '/hotels/owner/my-hotels',
      providesTags: ['Hotel'],
    }),
    fetchHotelsByOwner: builder.query({
      query: (ownerId) => `/hotels/owner/${ownerId}`,
      providesTags: ['Hotel'],
    }),
    createHotel: builder.mutation({
      query: (data) => ({ url: '/hotels', method: 'POST', body: data }),
      invalidatesTags: ['Hotel'],
    }),
    updateHotel: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/hotels/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Hotel'],
    }),
    deleteHotel: builder.mutation({
      query: (id) => ({ url: `/hotels/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Hotel'],
    }),

    // ================== ROOMS & ROOM TYPES ==================
    fetchRooms: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/rooms`,
      providesTags: ['Room'],
    }),
    createRoom: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/rooms`, method: 'POST', body: data }),
      invalidatesTags: ['Room'],
    }),
    updateRoom: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/rooms/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Room'],
    }),
    deleteRoom: builder.mutation({
      query: (id) => ({ url: `/rooms/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Room'],
    }),
    fetchRoomTypes: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/room-types`,
      providesTags: ['RoomType'],
    }),
    createRoomType: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/room-types`, method: 'POST', body: data }),
      invalidatesTags: ['RoomType'],
    }),

    // ================== MEDIA & COUPONS ==================
    fetchHotelMedia: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/media`,
      providesTags: ['Media'],
    }),
    createHotelMedia: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/media`, method: 'POST', body: data }),
      invalidatesTags: ['Media'],
    }),
    uploadMedia: builder.mutation({
      query: (data) => ({ url: '/media/upload', method: 'POST', body: data }),
      invalidatesTags: ['Media'],
    }),
    fetchHotelCoupons: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/coupons`,
      providesTags: ['Coupon'],
    }),
    createHotelCoupon: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/coupons`, method: 'POST', body: data }),
      invalidatesTags: ['Coupon'],
    }),
    validateCoupon: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/coupons/validate`, method: 'POST', body: data }),
    }),

    // ================== REVIEWS ==================
    submitReview: builder.mutation({
      query: (data) => ({ url: '/reviews', method: 'POST', body: data }),
      invalidatesTags: ['Review'],
    }),
    fetchHotelReviews: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/reviews`,
      providesTags: ['Review'],
    }),
    fetchMyReviews: builder.query({
      query: () => '/reviews/my-reviews',
      providesTags: ['Review'],
    }),

    // ================== STAFF & ADMIN ==================
    assignStaff: builder.mutation({
      query: ({ hotelId, ...data }) => ({ url: `/hotels/${hotelId}/staff`, method: 'POST', body: data }),
      invalidatesTags: ['Staff'],
    }),
    fetchStaffByHotel: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/staff`,
      providesTags: ['Staff'],
    }),
    fetchAdminHotels: builder.query({
      query: () => '/admin/hotels',
      providesTags: ['Hotel'],
    }),
    updateHotelStatus: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/admin/hotels/${id}/status`, method: 'PATCH', body: data }),
      invalidatesTags: ['Hotel'],
    }),
    fetchAllUsers: builder.query({
      query: () => '/users',
      providesTags: ['User'],
    }),
    fetchAllBookings: builder.query({
      query: () => '/admin/bookings',
      providesTags: ['Booking'],
    }),
    fetchAllPayments: builder.query({
      query: () => '/admin/payments',
      providesTags: ['Booking'],
    }),
    fetchAllRooms: builder.query({
      query: () => '/admin/rooms',
      providesTags: ['Room'],
    }),
    fetchAllRoomTypes: builder.query({
      query: () => '/admin/room-types',
      providesTags: ['RoomType'],
    }),
    fetchAllStaff: builder.query({
      query: () => '/admin/staff',
      providesTags: ['Staff'],
    }),
    fetchAllMedia: builder.query({
      query: () => '/admin/media',
      providesTags: ['Media'],
    }),
    fetchAllNotifications: builder.query({
      query: () => '/admin/notifications',
      providesTags: ['Notification'],
    }),
    fetchAllRewards: builder.query({
      query: () => '/admin/rewards',
      providesTags: ['Reward'],
    }),
    fetchAllReviews: builder.query({
      query: () => '/admin/reviews',
      providesTags: ['Review'],
    }),
    fetchAllCoupons: builder.query({
      query: () => '/admin/coupons',
      providesTags: ['Coupon'],
    }),
    
    // ================== BOOKINGS ==================
    createBooking: builder.mutation({
      query: (data) => ({ url: '/bookings', method: 'POST', body: data }),
      invalidatesTags: ['Booking', 'Reward'],
    }),
    fetchMyBookings: builder.query({
      query: () => '/bookings/my-bookings',
      providesTags: ['Booking'],
    }),
    fetchHotelBookings: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/bookings`,
      providesTags: ['Booking'],
    }),
    updateBooking: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/bookings/${id}`, method: 'PUT', body: data }),
      invalidatesTags: ['Booking'],
    }),
    updateBookingStatus: builder.mutation({
      query: ({ id, ...data }) => ({ url: `/bookings/${id}/status`, method: 'PATCH', body: data }),
      invalidatesTags: ['Booking'],
    }),

    // ================== PAYMENTS ==================
    processPayment: builder.mutation({
      query: (data) => ({ url: '/payments', method: 'POST', body: data }),
      invalidatesTags: ['Booking'],
    }),
    
    // ================== REWARDS & NOTIFICATIONS ==================
    fetchRewardBalance: builder.query({
      query: () => '/rewards/balance',
      providesTags: ['Reward'],
    }),
    fetchRewardHistory: builder.query({
      query: () => '/rewards/history',
      providesTags: ['Reward'],
    }),
    fetchMyNotifications: builder.query({
      query: () => '/notifications',
      providesTags: ['Notification'],
    }),
    markNotificationRead: builder.mutation({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'PATCH' }),
      invalidatesTags: ['Notification'],
    }),
    markAllNotificationsRead: builder.mutation({
      query: () => ({ url: `/notifications/read-all`, method: 'PATCH' }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const {
  // Auth
  useRegisterUserMutation,
  useLoginUserMutation,
  useVerifyEmailMutation,
  // Users
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useFetchAllUsersQuery,
  // Hotels
  useFetchHotelsQuery,
  useFetchHotelDetailsQuery,
  useFetchMyHotelsQuery,
  useFetchHotelsByOwnerQuery,
  useCreateHotelMutation,
  useUpdateHotelMutation,
  useDeleteHotelMutation,
  useFetchAdminHotelsQuery,
  useUpdateHotelStatusMutation,
  // Rooms & RoomTypes
  useFetchRoomsQuery,
  useCreateRoomMutation,
  useUpdateRoomMutation,
  useDeleteRoomMutation,
  useFetchAllRoomsQuery,
  useFetchRoomTypesQuery,
  useCreateRoomTypeMutation,
  useFetchAllRoomTypesQuery,
  // Media & Coupons
  useFetchHotelMediaQuery,
  useCreateHotelMediaMutation,
  useUploadMediaMutation,
  useFetchAllMediaQuery,
  useFetchHotelCouponsQuery,
  useCreateHotelCouponMutation,
  useValidateCouponMutation,
  useFetchAllCouponsQuery,
  // Reviews
  useSubmitReviewMutation,
  useFetchHotelReviewsQuery,
  useFetchMyReviewsQuery,
  useFetchAllReviewsQuery,
  // Staff
  useAssignStaffMutation,
  useFetchStaffByHotelQuery,
  useFetchAllStaffQuery,
  // Bookings & Payments
  useFetchHotelBookingsQuery,
  useCreateBookingMutation,
  useFetchMyBookingsQuery,
  useUpdateBookingMutation,
  useUpdateBookingStatusMutation,
  useProcessPaymentMutation,
  useFetchAllBookingsQuery,
  useFetchAllPaymentsQuery,
  // Rewards & Notifications
  useFetchRewardBalanceQuery,
  useFetchRewardHistoryQuery,
  useFetchAllRewardsQuery,
  useFetchMyNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
  useFetchAllNotificationsQuery,
} = apiSlice;

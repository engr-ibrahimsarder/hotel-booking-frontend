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
  tagTypes: ['User', 'Hotel', 'Room', 'Booking', 'Review', 'Notification', 'Reward'],
  endpoints: (builder) => ({
    // ================== AUTH ==================
    registerUser: builder.mutation({
      query: (data) => ({ url: '/auth/register', method: 'POST', body: data }),
    }),
    loginUser: builder.mutation({
      query: (data) => ({ url: '/auth/login', method: 'POST', body: data }),
    }),
    verifyEmail: builder.mutation({
      query: (data) => ({ url: '/auth/verify-email', method: 'POST', body: data }),
    }),
    
    // ================== USERS ==================
    getMyProfile: builder.query({
      query: () => '/users/me',
      providesTags: ['User'],
    }),
    updateMyProfile: builder.mutation({
      query: (data) => ({ url: '/users/me', method: 'PUT', body: data }),
      invalidatesTags: ['User'],
    }),
    
    // ================== HOTELS ==================
    fetchHotels: builder.query({
      query: () => '/hotels',
      providesTags: ['Hotel'],
    }),
    fetchHotelDetails: builder.query({
      query: (id) => `/hotels/${id}`,
      providesTags: ['Hotel', 'Room', 'Review'],
    }),
    fetchMyHotels: builder.query({
      query: () => '/hotels/owner/my-hotels',
      providesTags: ['Hotel'],
    }),
    createHotel: builder.mutation({
      query: (data) => ({ url: '/hotels', method: 'POST', body: data }),
      invalidatesTags: ['Hotel'],
    }),
    fetchRooms: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/rooms`,
      providesTags: ['Room'],
    }),
    fetchHotelBookings: builder.query({
      query: (hotelId) => `/hotels/${hotelId}/bookings`,
      providesTags: ['Booking'],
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
  useRegisterUserMutation,
  useLoginUserMutation,
  useVerifyEmailMutation,
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useFetchHotelsQuery,
  useFetchHotelDetailsQuery,
  useFetchMyHotelsQuery,
  useCreateHotelMutation,
  useFetchRoomsQuery,
  useFetchHotelBookingsQuery,
  useCreateBookingMutation,
  useFetchMyBookingsQuery,
  useUpdateBookingStatusMutation,
  useProcessPaymentMutation,
  useFetchRewardBalanceQuery,
  useFetchRewardHistoryQuery,
  useFetchMyNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = apiSlice;

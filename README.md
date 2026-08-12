# Hotel Booking System - Frontend

Welcome to the **Hotel Booking System** frontend repository. This is a comprehensive, modern web application built with React, offering a seamless experience for booking hotels, managing properties, and administrating the entire platform.

## 🌟 Project Overview
This project is a complete hotel management and booking platform that caters to three distinct types of users: **Customers**, **Hotel Owners**, and **System Administrators**. It provides a role-based architecture where each user type gets a dedicated dashboard with tools and features tailored to their specific needs.

---

## 👥 Role-Based Features

### 1. User (Customer)
The regular user who visits the site to find and book accommodations.
- **Explore Hotels & Rooms:** Browse a wide variety of hotels, filter by location, and view detailed room amenities.
- **Secure Bookings:** Book rooms seamlessly and view booking history.
- **Payment Gateway:** Secure online payments (integrated with SSLCommerz).
- **Reviews & Ratings:** Leave reviews for hotels they have stayed in.
- **Coupons:** Apply discount coupons during checkout.
- **User Dashboard:** Manage profile, view upcoming trips, past bookings, and receive personalized notifications.

### 2. Hotel Owner
The property manager or owner who lists their hotels on the platform.
- **Owner Dashboard:** A centralized hub for managing all hotel operations.
- **Property Management:** Add, update, and manage multiple hotels and room types.
- **Media Gallery:** Upload and manage images for hotels and rooms to attract customers.
- **Booking Management:** View, approve, or cancel bookings made at their properties.
- **Seasonal Pricing:** Set dynamic pricing based on seasons, holidays, or weekends.
- **Coupon Management:** Create promotional codes and discounts for their specific hotels.
- **Staff Management:** Add hotel staff and manage their roles within the system.

### 3. Admin (System Administrator)
The superuser who manages the entire platform.
- **Admin Dashboard:** High-level overview of system analytics and revenue.
- **User Management:** View and manage all registered users, owners, and their roles.
- **Platform Monitoring:** Oversee all bookings, payments, and system activities across all hotels.
- **Subscription Plans:** Manage and create subscription tiers for Hotel Owners to use the platform.

---

## 🚀 Key Technical Features
- **Centralized API Management:** All backend communications are routed through a secure Axios instance (`src/services/api.js`).
- **JWT Authentication:** Secure login and role-based route protection.
- **Dynamic Routing:** React Router is used to handle complex nested routes for different dashboards.
- **Responsive Design:** Fully responsive UI that works flawlessly on desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack
- **Framework:** React.js (Vite)
- **Styling:** CSS / Modern UI components
- **HTTP Client:** Axios
- **Routing:** React Router DOM

## ⚙️ Setup & Installation
1. Clone the repository.
2. Install dependencies: `npm install`
3. Set the environment variables (e.g., `VITE_API_URL` for the backend API).
4. Run the development server: `npm run dev`

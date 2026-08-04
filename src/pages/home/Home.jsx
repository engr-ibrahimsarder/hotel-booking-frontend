import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchHotels } from '../../services/api';
import './Home.css';

// Import Sections
import HeroSection from './sections/HeroSection';
import AboutUs from './sections/AboutUs';
import RoomsAndSuites from './sections/RoomsAndSuites';
import HotelFacilities from './sections/HotelFacilities';
import WhyChooseUs from './sections/WhyChooseUs';
import RestaurantMenu from './sections/RestaurantMenu';
import VideoTour from './sections/VideoTour';
import Testimonials from './sections/Testimonials';
import FAQSection from './sections/FAQSection';
import BlogSection from './sections/BlogSection';

const Home = () => {
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [allHotels, setAllHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isOccupancyOpen, setIsOccupancyOpen] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [occupancy, setOccupancy] = useState({ adults: 2, children: 0, rooms: 1, pets: false });
  const [destination, setDestination] = useState("Cox's Bazar");

  const navigate = useNavigate();

  const fallbackRooms = [
    { id: 1, name: "Standard Rooms", base_price: 150, rating: 4.9, beds: 1, baths: 1, sqft: 300, imageUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Grand Resort Suites", base_price: 250, rating: 5.0, beds: 2, baths: 2, sqft: 500, imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Luxury Ocean View", base_price: 320, rating: 4.8, beds: 2, baths: 2, sqft: 650, imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Royal Palace Suite", base_price: 450, rating: 4.9, beds: 3, baths: 3, sqft: 900, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Presidential Penthouse", base_price: 750, rating: 5.0, beds: 4, baths: 4, sqft: 1500, imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Executive Deluxe Villa", base_price: 380, rating: 4.7, beds: 2, baths: 2, sqft: 720, imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
  ];

  useEffect(() => {
    const loadHotels = async () => {
      try {
        const res = await fetchHotels();
        const hotelsData = res.data.data || res.data || [];
        const finalHotels = (Array.isArray(hotelsData) && hotelsData.length > 0) ? hotelsData : fallbackRooms;
        setAllHotels(finalHotels);
        setFeaturedHotels(finalHotels.slice(0, 3));
      } catch (err) {
        console.error("Failed to load featured hotels, using fallback rooms", err);
        setAllHotels(fallbackRooms);
        setFeaturedHotels(fallbackRooms.slice(0, 3));
      } finally {
        setLoading(false);
      }
    };
    loadHotels();
  }, []);

  return (
    <div className="home-page">
      <HeroSection
        isCalendarOpen={isCalendarOpen}
        setIsCalendarOpen={setIsCalendarOpen}
        isOccupancyOpen={isOccupancyOpen}
        setIsOccupancyOpen={setIsOccupancyOpen}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        occupancy={occupancy}
        setOccupancy={setOccupancy}
        destination={destination}
        setDestination={setDestination}
        navigate={navigate}
      />
      <AboutUs />
      <RoomsAndSuites loading={loading} hotels={allHotels.slice(0, 8)} navigate={navigate} />
      <HotelFacilities />
      <VideoTour />
      <WhyChooseUs />
      <RestaurantMenu />
      <Testimonials />
      <FAQSection />
      <BlogSection />
    </div>
  );
};

export default Home;

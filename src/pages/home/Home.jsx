import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchHotelsQuery } from '../../services/apiSlice';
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
  
  const { data: hotelsResponse, isLoading: loading } = useFetchHotelsQuery();

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isOccupancyOpen, setIsOccupancyOpen] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [occupancy, setOccupancy] = useState({ adults: 2, children: 0, rooms: 1, pets: false });
  const [destination, setDestination] = useState("Cox's Bazar");

  const navigate = useNavigate();

  useEffect(() => {
    if (hotelsResponse) {
      const hotelsData = hotelsResponse.data || hotelsResponse || [];
      const finalHotels = (Array.isArray(hotelsData) && hotelsData.length > 0) ? hotelsData : [];
      setAllHotels(finalHotels);
      setFeaturedHotels(finalHotels.slice(0, 3));
    } else if (!loading) {
      setAllHotels([]);
      setFeaturedHotels([]);
    }
  }, [hotelsResponse, loading]);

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

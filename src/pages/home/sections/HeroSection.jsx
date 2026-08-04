import React, { useRef, useEffect } from 'react';
import { BedDouble, Calendar, User, X, ChevronDown } from 'lucide-react';
import DateRangePopover from '../../../components/DateRangePopover';
import OccupancyPopover from '../../../components/OccupancyPopover';

const HeroSection = ({
  isCalendarOpen,
  setIsCalendarOpen,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  isOccupancyOpen,
  setIsOccupancyOpen,
  occupancy,
  setOccupancy,
  destination = "",
  setDestination = () => { },
  navigate
}) => {
  const searchBarRef = useRef(null);
  const destinationInputRef = useRef(null);

  // Close popovers when clicking outside the floating search bar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target)) {
        if (isCalendarOpen) setIsCalendarOpen(false);
        if (isOccupancyOpen) setIsOccupancyOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCalendarOpen, setIsCalendarOpen, isOccupancyOpen, setIsOccupancyOpen]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination && destination.trim()) {
      params.set('destination', destination.trim());
    }
    if (startDate) {
      params.set('start', startDate.toISOString().split('T')[0]);
    }
    if (endDate) {
      params.set('end', endDate.toISOString().split('T')[0]);
    }
    if (occupancy) {
      params.set('adults', occupancy.adults);
      params.set('children', occupancy.children);
      params.set('rooms', occupancy.rooms);
    }
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <section className="premium-hero">
      <div className="hero-grid container">
        <div className="hero-text-content">
          <h1 className="hero-title">Find Your Perfect Luxury Stay</h1>
          <p className="hero-description">
            <br /> Experience seamless booking, exclusive deals, and unmatched hospitality for your next holiday.
          </p>
        </div>
      </div>

      {/* Floating Search Bar */}
      <div className="floating-search-wrapper container">
        <div className="search-fields-row new-search-bar" ref={searchBarRef}>
          {/* Destination */}
          <div
            className="search-field-new destination-field"
            onClick={() => {
              if (isCalendarOpen) setIsCalendarOpen(false);
              if (isOccupancyOpen) setIsOccupancyOpen(false);
              destinationInputRef.current?.focus();
            }}
            style={{ cursor: 'text' }}
          >
            <div className="search-icon-left">
              <BedDouble size={24} strokeWidth={1} />
            </div>
            <div className="search-input-content">
              <label>Enter destination</label>
              <input
                ref={destinationInputRef}
                type="text"
                placeholder="e.g. Cox's Bazar, Dhaka, Miami..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
              />
            </div>
            {destination ? (
              <button
                type="button"
                className="search-clear-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setDestination('');
                  destinationInputRef.current?.focus();
                }}
                title="Clear destination"
              >
                <X size={16} />
              </button>
            ) : null}
          </div>

          {/* Dates */}
          <div
            className="search-field-new"
            onClick={(e) => {
              e.stopPropagation();
              setIsCalendarOpen(!isCalendarOpen);
              if (isOccupancyOpen) setIsOccupancyOpen(false);
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="search-icon-left">
              <Calendar size={24} strokeWidth={1} />
            </div>
            <div className="search-input-content">
              <label>Select dates</label>
              <div className="fake-input-text">
                {startDate ? startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Check-in date'}
                &mdash;
                {endDate ? endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Check-out date'}
              </div>
            </div>

            {isCalendarOpen && (
              <DateRangePopover
                startDate={startDate}
                endDate={endDate}
                onChange={(start, end) => {
                  setStartDate(start);
                  setEndDate(end);
                  if (start && end) {
                    setIsCalendarOpen(false);
                  }
                }}
              />
            )}
          </div>

          {/* Occupancy */}
          <div
            className="search-field-new"
            onClick={(e) => {
              e.stopPropagation();
              setIsOccupancyOpen(!isOccupancyOpen);
              if (isCalendarOpen) setIsCalendarOpen(false);
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="search-icon-left">
              <User size={24} strokeWidth={1} />
            </div>
            <div className="search-input-content">
              <label>Select occupancy</label>
              <div className="fake-input-text">
                {occupancy.adults} adult{occupancy.adults > 1 ? 's' : ''} &middot; {occupancy.children} children &middot; {occupancy.rooms} room{occupancy.rooms > 1 ? 's' : ''}
              </div>
            </div>
            <div className="search-chevron-right">
              <ChevronDown size={20} />
            </div>

            {isOccupancyOpen && (
              <OccupancyPopover
                occupancy={occupancy}
                setOccupancy={setOccupancy}
                onClose={(e) => {
                  e.stopPropagation();
                  setIsOccupancyOpen(false);
                }}
              />
            )}
          </div>

          {/* Search Button */}
          <button type="button" className="search-submit-btn-new" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

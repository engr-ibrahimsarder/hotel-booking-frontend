import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import HotelCard from '../components/HotelCard';
import { useFetchHotelsQuery } from '../services/apiSlice';
import { Filter, Search, RotateCcw, X, Star, Sparkles, Hotel as HotelIcon } from 'lucide-react';
import './Hotels.css';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  
  const { data: response, isLoading: loading, error: apiError } = useFetchHotelsQuery();

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('destination') || searchParams.get('search') || '');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedRatings, setSelectedRatings] = useState([]);

  useEffect(() => {
    const paramDest = searchParams.get('destination') || searchParams.get('search') || '';
    setSearchQuery(paramDest);
  }, [searchParams]);

  useEffect(() => {
    if (response) {
      const loaded = response.data || response || [];
      if (Array.isArray(loaded) && loaded.length > 0) {
        const processed = loaded.map(h => ({
          ...h,
          base_price: Number(h.base_price || h.price || 150),
          rating: Number(h.rating || 4.5),
          imageUrl: h.imageUrl || h.image || "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&w=800&q=80",
          city: h.city || "Unknown City",
          address: h.address || "Unknown Address",
        }));
        setHotels(processed);
      } else {
        setHotels([]);
      }
    } else if (!loading) {
      setHotels([]);
    }
  }, [response, loading]);

  const handleRatingToggle = (star) => {
    setSelectedRatings(prev => 
      prev.includes(star) ? prev.filter(r => r !== star) : [...prev, star]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setMaxPrice(1000);
    setSelectedRatings([]);
    setSearchParams({});
  };

  // Normalize string for search matching (ignoring punctuation like apostrophes in Cox's Bazar vs Coxs Bazar)
  const normalize = (str) => (str || '').toString().toLowerCase().replace(/['"`,\-.]/g, '').trim();

  const filteredHotels = hotels.filter(hotel => {
    // Search text match
    const query = normalize(searchQuery);
    const matchesSearch = !query || 
      normalize(hotel.name).includes(query) ||
      normalize(hotel.city).includes(query) ||
      normalize(hotel.address).includes(query) ||
      normalize(hotel.description).includes(query);

    // Price match
    const price = Number(hotel.base_price || hotel.price || 0);
    const matchesPrice = price <= maxPrice;

    // Rating match
    const roundedRating = Math.round(Number(hotel.rating || 5));
    const floorRating = Math.floor(Number(hotel.rating || 5));
    const matchesRating = selectedRatings.length === 0 || 
      selectedRatings.includes(roundedRating) || selectedRatings.includes(floorRating);

    return matchesSearch && matchesPrice && matchesRating;
  });

  return (
    <div className="hotels-page">
      <div className="page-header">
        <h1>
          <Sparkles size={30} style={{ color: 'var(--accent)' }} /> 
          Explore Hotels & Resorts
        </h1>
        <p>Find the best luxury accommodations matching your exact preferences</p>
      </div>

      <div className="hotels-layout">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar glass-panel">
          <div className="filter-header">
            <h3><Filter size={20} style={{ color: 'var(--primary)' }} /> Filters</h3>
            {(searchQuery || maxPrice < 1000 || selectedRatings.length > 0) && (
              <button 
                type="button"
                className="reset-btn-link"
                onClick={handleResetFilters}
                title="Reset All Filters"
              >
                <RotateCcw size={14} /> Reset
              </button>
            )}
          </div>
          
          <div className="filter-group">
            <h4>Destination or Keyword</h4>
            <div className="search-input">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="City, hotel name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')} 
                  style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' }}
                  title="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="filter-group">
            <h4>Max Price: ${maxPrice}</h4>
            <input 
              type="range" 
              min="50" 
              max="1000" 
              step="25"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-slider" 
            />
            <div className="price-labels">
              <span>$50</span>
              <span>$1000</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Rating</h4>
            <div className="checkbox-group">
              {[5, 4, 3].map(star => (
                <label key={star} className="rating-label">
                  <input 
                    type="checkbox" 
                    checked={selectedRatings.includes(star)}
                    onChange={() => handleRatingToggle(star)}
                  /> 
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', marginLeft: '6px' }}>
                    {Array.from({ length: star }).map((_, idx) => (
                      <Star key={idx} size={14} fill="var(--accent)" color="var(--accent)" />
                    ))}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '4px' }}>& up</span>
                </label>
              ))}
            </div>
          </div>

          <button type="button" className="btn btn-primary w-full reset-btn-main" onClick={handleResetFilters}>
            <RotateCcw size={16} style={{ marginRight: '8px' }} /> Reset Filters
          </button>
        </aside>

        {/* Hotels Grid */}
        <div className="hotels-content">
          {loading ? (
            <div className="loader">Loading luxury accommodations...</div>
          ) : (
            <div>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', padding: '0 0.25rem' }}>
                <span>
                  Showing <strong style={{ color: 'var(--text-main)' }}>{filteredHotels.length}</strong> available {filteredHotels.length === 1 ? 'property' : 'properties'}
                  {searchQuery ? ` matching "${searchQuery}"` : ''}
                </span>
              </div>

              {filteredHotels.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem', borderRadius: '16px' }}>
                  <HotelIcon size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.6 }} />
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>No accommodations match your criteria</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
                    Try adjusting your keyword search, raising the maximum price threshold, or resetting your filter preferences.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                    <RotateCcw size={16} style={{ marginRight: '8px' }} /> View All Properties
                  </button>
                </div>
              ) : (
                <div className="hotels-grid">
                  {filteredHotels.map(hotel => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hotels;

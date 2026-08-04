import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import HotelCard from '../components/HotelCard';
import { fetchHotels } from '../services/api';
import { Filter, Search, RotateCcw, X, Star, Sparkles, Hotel as HotelIcon } from 'lucide-react';
import './Hotels.css';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('destination') || searchParams.get('search') || '');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedRatings, setSelectedRatings] = useState([]);

  useEffect(() => {
    const paramDest = searchParams.get('destination') || searchParams.get('search') || '';
    setSearchQuery(paramDest);
  }, [searchParams]);

  useEffect(() => {
    const dummyHotels = [
      {
        id: 1,
        name: "Ocean View Resort",
        city: "Cox's Bazar",
        address: "Kolatoli Beach Road",
        base_price: 150,
        rating: 4.9,
        description: "Experience the longest sea beach from your balcony with panoramic ocean views and luxury amenities.",
        imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        name: "Royal Tulip Sea Pearl Beach Resort",
        city: "Cox's Bazar",
        address: "Inani Beach",
        base_price: 280,
        rating: 5.0,
        description: "A 5-star luxury beachfront resort featuring multiple swimming pools, water park, and world-class dining.",
        imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        name: "The Grand Lotus",
        city: "Dhaka",
        address: "Gulshan 2, Dhaka",
        base_price: 200,
        rating: 4.8,
        description: "A luxurious stay in the diplomatic heart of Dhaka with premium rooftop infinity pool and fitness center.",
        imageUrl: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 4,
        name: "Sylhet Tea Resort & Spa",
        city: "Sylhet",
        address: "Srimangal Road",
        base_price: 170,
        rating: 4.9,
        description: "A peaceful green retreat surrounded by lush organic tea gardens, featuring spa treatments and guided nature hikes.",
        imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 5,
        name: "Grand Plaza Hotel",
        city: "New York",
        address: "123 5th Ave, NYC",
        base_price: 350,
        rating: 4.8,
        description: "A luxury hotel in the heart of NYC with stunning skyline views, concierge service, and premium amenities.",
        imageUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        name: "Miami Beach Paradise",
        city: "Miami",
        address: "456 Ocean Drive, Miami",
        base_price: 420,
        rating: 5.0,
        description: "Relax by the turquoise ocean at this iconic beachfront resort with vibrant nightlife and private poolside cabanas.",
        imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ];

    const loadHotels = async () => {
      try {
        const response = await fetchHotels();
        const loaded = response.data.data || response.data || [];
        if (Array.isArray(loaded) && loaded.length > 0) {
          // Normalize API hotels so price and rating filter reliably
          const fallbackPrices = [150, 280, 200, 170, 350, 420, 190];
          const fallbackRatings = [4.9, 5.0, 4.8, 4.9, 4.8, 5.0, 4.7];
          const fallbackImages = dummyHotels.map(h => h.imageUrl);

          const processed = loaded.map((h, idx) => ({
            ...h,
            base_price: Number(h.base_price || h.price || fallbackPrices[idx % fallbackPrices.length]),
            rating: Number(h.rating || fallbackRatings[idx % fallbackRatings.length]),
            imageUrl: h.imageUrl || fallbackImages[idx % fallbackImages.length],
            city: h.city || "Cox's Bazar",
            address: h.address || "Beach Road",
          }));
          setHotels(processed);
        } else {
          setHotels(dummyHotels);
        }
      } catch (err) {
        console.error("Failed to fetch from API, using rich fallback data.", err);
        setHotels(dummyHotels);
      } finally {
        setLoading(false);
      }
    };
    
    loadHotels();
  }, []);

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

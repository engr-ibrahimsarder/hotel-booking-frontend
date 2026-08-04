import React from 'react';
import { Link } from 'react-router-dom';
import './OccupancyPopover.css';

const OccupancyPopover = ({ occupancy, setOccupancy, onClose }) => {
  const handleIncrement = (field) => {
    setOccupancy(prev => ({ ...prev, [field]: prev[field] + 1 }));
  };

  const handleDecrement = (field) => {
    setOccupancy(prev => {
      if (field === 'adults' && prev[field] <= 1) return prev; // Minimum 1 adult
      if (field === 'children' && prev[field] <= 0) return prev; // Minimum 0 children
      if (field === 'rooms' && prev[field] <= 1) return prev; // Minimum 1 room
      return { ...prev, [field]: prev[field] - 1 };
    });
  };

  const togglePets = () => {
    setOccupancy(prev => ({ ...prev, pets: !prev.pets }));
  };

  return (
    <div className="occupancy-popover" onClick={(e) => e.stopPropagation()}>
      <div className="occ-row">
        <span>Adults</span>
        <div className="occ-controls">
          <button 
            className="occ-btn" 
            onClick={() => handleDecrement('adults')}
            disabled={occupancy.adults <= 1}
          >&minus;</button>
          <span className="occ-val">{occupancy.adults}</span>
          <button className="occ-btn" onClick={() => handleIncrement('adults')}>&#43;</button>
        </div>
      </div>
      
      <div className="occ-row">
        <span>Children</span>
        <div className="occ-controls">
          <button 
            className="occ-btn" 
            onClick={() => handleDecrement('children')}
            disabled={occupancy.children <= 0}
          >&minus;</button>
          <span className="occ-val">{occupancy.children}</span>
          <button className="occ-btn" onClick={() => handleIncrement('children')}>&#43;</button>
        </div>
      </div>

      <div className="occ-row">
        <span>Rooms</span>
        <div className="occ-controls">
          <button 
            className="occ-btn" 
            onClick={() => handleDecrement('rooms')}
            disabled={occupancy.rooms <= 1}
          >&minus;</button>
          <span className="occ-val">{occupancy.rooms}</span>
          <button className="occ-btn" onClick={() => handleIncrement('rooms')}>&#43;</button>
        </div>
      </div>

      <div className="occ-divider"></div>

      <div className="pets-row">
        <span>Traveling with pets?</span>
        <div className={`toggle-switch ${occupancy.pets ? 'active' : ''}`} onClick={togglePets}>
          <div className="toggle-thumb"></div>
        </div>
      </div>

      <div className="pets-info">
        Assistance animals aren't considered pets.
        <br />
        <Link to="/about" onClick={onClose}>Read more about traveling with assistance animals</Link>
      </div>

      <button className="occ-done-btn" onClick={onClose}>
        Done
      </button>
    </div>
  );
};

export default OccupancyPopover;

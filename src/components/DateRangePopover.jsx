import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import './DateRangePopover.css';

const DateRangePopover = ({ startDate, endDate, onChange }) => {
  const [activeTab, setActiveTab] = useState('Calendar');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [flexibleOption, setFlexibleOption] = useState('Exact dates');

  const flexibleOptionsList = ['Exact dates', '± 1 day', '± 2 days', '± 3 days', '± 7 days'];

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Make Monday=0, Sunday=6
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleDateClick = (date) => {
    if (!startDate || (startDate && endDate)) {
      onChange(date, null);
    } else if (date < startDate) {
      onChange(date, null);
    } else {
      onChange(startDate, date);
    }
  };

  const isSelected = (date) => {
    if (startDate && date.getTime() === startDate.getTime()) return true;
    if (endDate && date.getTime() === endDate.getTime()) return true;
    return false;
  };

  const isBetween = (date) => {
    if (startDate && endDate) {
      return date > startDate && date < endDate;
    }
    return false;
  };

  const renderMonth = (offsetMonths) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + offsetMonths;
    const dateOfThisMonth = new Date(year, month, 1);
    
    const daysInMonth = getDaysInMonth(dateOfThisMonth.getFullYear(), dateOfThisMonth.getMonth());
    const firstDay = getFirstDayOfMonth(dateOfThisMonth.getFullYear(), dateOfThisMonth.getMonth());
    
    const monthName = dateOfThisMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

    const blanks = Array(firstDay).fill(null).map((_, i) => (
      <span key={`empty-${i}`} className="empty"></span>
    ));

    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const currentDayDate = new Date(dateOfThisMonth.getFullYear(), dateOfThisMonth.getMonth(), i + 1);
      
      let className = "";
      if (isSelected(currentDayDate)) className = "active";
      else if (isBetween(currentDayDate)) className = "between";

      return (
        <span 
          key={`day-${i}`} 
          className={className}
          onClick={() => handleDateClick(currentDayDate)}
        >
          {i + 1}
        </span>
      );
    });

    return (
      <div className="calendar-month">
        <div className="month-header">
          {offsetMonths === 0 && <button className="prev-month-btn" onClick={handlePrevMonth}><ChevronLeft size={20} /></button>}
          <h4>{monthName}</h4>
          {offsetMonths === 1 && <button className="next-month-btn" onClick={handleNextMonth}><ChevronRight size={20} /></button>}
        </div>
        <div className="weekdays">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
        <div className="days">
          {blanks}
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className="date-range-popover" onClick={(e) => e.stopPropagation()}>
      <div className="popover-tabs">
        <button 
          className={`popover-tab ${activeTab === 'Calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('Calendar')}
        >
          Calendar
        </button>
        <button 
          className={`popover-tab ${activeTab === 'Flexible' ? 'active' : ''}`}
          onClick={() => setActiveTab('Flexible')}
        >
          I'm flexible
        </button>
      </div>
      
      {activeTab === 'Calendar' && (
        <div className="popover-calendars">
          {renderMonth(0)}
          {renderMonth(1)}
        </div>
      )}
      
      <div className="flexible-options">
        <h4>Flexible date options</h4>
        <div className="options-buttons">
          {flexibleOptionsList.map(opt => (
            <button 
              key={opt}
              className={`opt-btn ${flexibleOption === opt ? 'active' : ''}`}
              onClick={() => setFlexibleOption(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DateRangePopover;

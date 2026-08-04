import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Headset, ShieldCheck, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const LiveSupportWidget = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);
  
  // Do not show widget on admin dashboard routes or for logged in admin users
  if (location.pathname.startsWith('/admin') || localStorage.getItem('role') === 'admin') {
    return null;
  }

  const [userInfo, setUserInfo] = useState(() => {
    try {
      const stored = localStorage.getItem('user_info');
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          name: parsed.name || 'Guest User',
          email: parsed.email || 'guest@luxora.com',
          id: parsed.id || 'CHT-GUEST'
        };
      }
    } catch (e) {}
    return { name: 'Sarah Jenkins', email: 's.jenkins@vip.com', id: 'CHT-101' };
  });

  const [chatData, setChatData] = useState(() => {
    try {
      const saved = localStorage.getItem('luxora_realtime_support');
      if (saved) {
        const parsed = JSON.parse(saved);
        const myChat = parsed.find(c => c.email === userInfo.email || c.id === userInfo.id || c.customerName === userInfo.name);
        if (myChat) return myChat;
      }
    } catch (e) {}
    return {
      id: userInfo.id || 'CHT-101',
      customerName: userInfo.name,
      email: userInfo.email,
      avatar: userInfo.name.slice(0, 2).toUpperCase(),
      status: 'online',
      lastSeen: 'Just now',
      bookingRef: 'Live Web Inquiry',
      unread: 0,
      messages: [
        { sender: 'admin', text: `Hello ${userInfo.name}! Welcome to Luxora VIP Helpdesk. How may we assist with your reservations or stay today?`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]
    };
  });

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, chatData.messages]);

  // Sync with localStorage so Admin replies appear instantly without page reload
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const saved = localStorage.getItem('luxora_realtime_support');
        if (saved) {
          const parsed = JSON.parse(saved);
          const matched = parsed.find(c => c.email === userInfo.email || c.id === chatData.id || c.customerName === userInfo.name);
          if (matched) {
            setChatData(matched);
          }
        }
      } catch (e) {}
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('localChatUpdate', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('localChatUpdate', handleStorageChange);
    };
  }, [userInfo.email, chatData.id, userInfo.name]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = {
      sender: 'customer',
      text: messageText.trim(),
      time: timeStr
    };

    const updatedChat = {
      ...chatData,
      status: 'online',
      lastSeen: 'Just now',
      messages: [...chatData.messages, newMsg]
    };

    setChatData(updatedChat);
    setMessageText('');

    // Save to global localStorage list for Admin to see in real-time
    try {
      let allChats = [];
      const existing = localStorage.getItem('luxora_realtime_support');
      if (existing) {
        allChats = JSON.parse(existing);
      } else {
        allChats = [updatedChat];
      }
      const chatIndex = allChats.findIndex(c => c.id === updatedChat.id || c.email === updatedChat.email || c.customerName === updatedChat.customerName);
      if (chatIndex >= 0) {
        allChats[chatIndex] = updatedChat;
      } else {
        allChats.unshift(updatedChat);
      }
      localStorage.setItem('luxora_realtime_support', JSON.stringify(allChats));
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('localChatUpdate'));
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 9999 }}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #1c1c1c, #2b2b2b)',
            color: '#fff',
            border: '2px solid #f59e0b',
            padding: '12px 24px',
            borderRadius: '50px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '0.95rem',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(245, 158, 11, 0.4)'; }}
          onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.35)'; }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Headset size={22} style={{ color: '#f59e0b' }} />
            <span style={{ position: 'absolute', top: '-2px', right: '-4px', width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }} />
          </div>
          <span>VIP Live Support</span>
          <span style={{ background: '#f59e0b', color: '#000', fontSize: '0.72rem', fontWeight: '800', padding: '2px 8px', borderRadius: '20px' }}>ONLINE</span>
        </button>
      ) : (
        <div style={{
          width: '380px',
          height: '520px',
          background: '#0f172a',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '24px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.3s ease'
        }}>
          {/* Header */}
          <div style={{ padding: '16px 20px', background: 'linear-gradient(135deg, #1e293b, #0f172a)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #f59e0b, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <Headset size={20} />
              </div>
              <div>
                <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: '800', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Luxora Concierge <ShieldCheck size={16} style={{ color: '#06b6d4' }} />
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#94a3b8', marginTop: '2px' }}>
                  <span style={{ width: '7px', height: '7px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }} />
                  <span>Admin Support Online • Real-Time</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
            >
              <X size={22} />
            </button>
          </div>

          {/* Messages Feed */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', background: '#090e1a' }}>
            <div style={{ textAlign: 'center', margin: '8px 0' }}>
              <span style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b', fontSize: '0.72rem', fontWeight: '600', padding: '4px 12px', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={12} /> Instant VIP Guest Assistance
              </span>
            </div>

            {chatData.messages.map((msg, index) => {
              const isCust = msg.sender === 'customer';
              return (
                <div
                  key={index}
                  style={{
                    alignSelf: isCust ? 'flex-end' : 'flex-start',
                    maxWidth: '80%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isCust ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: isCust ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: isCust ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : '#1e293b',
                    color: '#fff',
                    fontSize: '0.9rem',
                    lineHeight: '1.45',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    border: isCust ? 'none' : '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '3px', padding: '0 4px' }}>
                    {isCust ? `You (${msg.time})` : `Admin Support (${msg.time})`}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input form */}
          <form
            onSubmit={handleSendMessage}
            style={{ padding: '12px 16px', background: '#0f172a', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', gap: '10px', alignItems: 'center' }}
          >
            <input
              type="text"
              placeholder="Type your question here..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              style={{ flex: 1, background: '#1e293b', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '14px', padding: '10px 14px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
            />
            <button
              type="submit"
              disabled={!messageText.trim()}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '14px',
                background: messageText.trim() ? 'linear-gradient(135deg, #f59e0b, #d97706)' : '#334155',
                color: '#000',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: messageText.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease'
              }}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default LiveSupportWidget;

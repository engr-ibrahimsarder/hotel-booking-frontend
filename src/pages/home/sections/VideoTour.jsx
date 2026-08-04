import React, { useEffect, useRef, useState } from 'react';
import { Play, Star } from 'lucide-react';
import './VideoTour.css';

const VideoTour = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Autoplay muted in background initially
    if (videoRef.current && !isPlaying) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay prevented by browser:", error);
        });
      }
    }
  }, []);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log("Play failed", e));
      }
    }
  }, [isPlaying]);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  return (
    <section className="video-tour-section">
      <div className={`video-tour-bg ${isPlaying ? 'is-playing' : ''}`}>
        <video
          ref={videoRef}
          autoPlay={true}
          loop={true}
          muted={!isPlaying}
          controls={isPlaying}
          playsInline={true}
          className="video-bg-img"
          src="hotel.mp4"
          poster="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        />
        {!isPlaying && <div className="video-overlay"></div>}
      </div>

      {!isPlaying && (
        <div className="video-tour-content container">
          <div className="video-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="#d89b65" color="#d89b65" className="star-icon" />
            ))}
          </div>
          <p className="video-subtitle">WATCH THE VIDEO</p>
          <h2 className="video-title">Take a Virtual Tour of Our Hotel</h2>
        </div>
      )}
    </section>
  );
};

export default VideoTour;

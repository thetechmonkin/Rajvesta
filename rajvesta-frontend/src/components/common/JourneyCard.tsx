import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface JourneyCardProps {
  title: string;
  slug: string;
  image: string;
  description: string;
}

/**
 * JourneyCard Component
 * 
 * Reusable card component for displaying journey/package tiles
 * Handles image loading, error states, and navigation on card click
 */
const JourneyCard = ({
  title,
  slug,
  image,
  description,
}: JourneyCardProps) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleCardClick = () => {
    navigate(`/packages/${slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div
      className="journey-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${title} packages`}
    >
      {/* Image Container */}
      <div className="journey-card-image-wrapper">
        {!imageError ? (
          <img
            src={image}
            alt={`${title} travel package`}
            className="journey-card-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="journey-card-image-placeholder">
            <span className="placeholder-text">Image not available</span>
          </div>
        )}
      </div>

      {/* Overlay Content */}
      <div className="journey-card-overlay">
        <div className="journey-card-content">
          <h3 className="journey-card-title">{title}</h3>
          <p className="journey-card-description">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default JourneyCard;

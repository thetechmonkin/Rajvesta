import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingModal from '../ui/BookingModal';

interface PackageCardProps {
  id: number;
  title: string;
  duration: {
    text: string;
  };
  price: {
    original: number;
    discounted: number;
    currency: string;
  };
  tag: string;
  image: string;
  inclusions: string[];
  route: string[];
}

const getInclusionIcon = (inclusion: string): string => {
  const iconMap: { [key: string]: string } = {
    Hotel: "🏨",
    Sightseeing: "🎒",
    Cab: "🚖",
    Meal: "🍽️",
  };
  return iconMap[inclusion] || "✓";
};

const PackageCard = ({
  id,
  title,
  duration,
  price,
  tag,
  image,
  inclusions,
  route,
}: PackageCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <div className="package-card">
        {/* Tag Badge */}
        <div className="package-tag">{tag}</div>

        {/* Image */}
        <div className="package-image" onClick={() => navigate(`/package/${id}`)}>
          <img src={image} alt={title} />
        </div>

        {/* Content */}
        <div className="package-content">
          <h3 className="package-title">{title}</h3>

          {/* Duration */}
          <div className="package-duration">
            <span className="duration-icon">📅</span>
            <span>{duration.text}</span>
          </div>

          {/* Route */}
          <div className="package-route">
            <span className="route-label">Route:</span>
            <p>{route.join(" → ")}</p>
          </div>

          {/* Inclusions - Horizontal Layout with Icons */}
          <div className="package-inclusions">
            {inclusions.map((inclusion, index) => (
              <span key={index} className="inclusion-item" data-icon={getInclusionIcon(inclusion)}>
                {inclusion}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="package-price">
            <div className="price-info">
              <span className="original-price">
                {price.currency}
                {price.original.toLocaleString()}
              </span>
              <span className="discounted-price">
                {price.currency}
                {price.discounted.toLocaleString()}
              </span>
            </div>
            <span className="discount-percent">
              Save {Math.round(((price.original - price.discounted) / price.original) * 100)}%
            </span>
          </div>

          {/* Buttons */}
          <div className="package-buttons">
            <button className="btn-know-more" onClick={() => navigate(`/package/${id}`)}>Know More</button>
            <button className="btn-book-now" onClick={() => setIsModalOpen(true)}>
              Book Now
            </button>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageId={id}
        packageName={title}
      />
    </>
  );
};

export default PackageCard;

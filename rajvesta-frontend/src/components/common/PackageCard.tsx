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

          {/* Buttons */}
          <div className="package-buttons">
            <button className="btn-know-more" onClick={() => navigate(`/package/${id}`)}>Know More</button>
            <button className="btn-book-now" onClick={() => setIsModalOpen(true)}>Book Now</button>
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

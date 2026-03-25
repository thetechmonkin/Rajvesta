import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingModal from '../ui/BookingModal';

interface PackageCardProps {
  id: number;
  title: string;
  tag: string;
  image: string;
}

const PackageCard = ({
  id,
  title,
  tag,
  image,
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

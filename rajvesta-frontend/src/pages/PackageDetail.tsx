import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import config from '../config';
import BookingModal from '../components/ui/BookingModal';
import '../styles/PackageDetail.css';

interface Package {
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
  description?: string;
  highlights?: string[];
  itinerary?: Array<{
    day: number;
    title: string;
    description: string;
    meals?: string[];
  }>;
}

const PackageDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState<Package | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Fetch package details from config
    const fetchPackageDetails = async () => {
      try {
        const packageId = parseInt(id || '1', 10);
        const packages = config.CHAR_DHAM_PACKAGES;
        const foundPackage = packages.find((pkg: Package) => pkg.id === packageId);
        
        if (foundPackage) {
          setPackageData(foundPackage);
        }
      } catch (error) {
        console.error('Error fetching package details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackageDetails();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading package details...</div>;
  }

  if (!packageData) {
    return (
      <div className="package-not-found">
        <h2>Package Not Found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="package-detail">
      <button className="back-button" onClick={() => navigate('/')}>← Back</button>
      
      <div className="detail-header">
        <div className="detail-image">
          <img src={packageData.image} alt={packageData.title} />
          <span className="detail-tag">{packageData.tag}</span>
        </div>
        
        <div className="detail-info">
          <h1>{packageData.title}</h1>
          
          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-icon">📅</span>
              <span>{packageData.duration.text}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">🗺️</span>
              <span>{packageData.route.join(' → ')}</span>
            </div>
          </div>

          <div className="detail-price">
            <div className="price-breakdown">
              <span className="original-price">
                {packageData.price.currency}{packageData.price.original.toLocaleString()}
              </span>
              <span className="discounted-price">
                {packageData.price.currency}{packageData.price.discounted.toLocaleString()}
              </span>
            </div>
            <span className="savings">
              Save {Math.round(((packageData.price.original - packageData.price.discounted) / packageData.price.original) * 100)}%
            </span>
          </div>

          <div className="detail-inclusions">
            <h3>Inclusions:</h3>
            <div className="inclusions-list">
              {packageData.inclusions.map((inclusion, index) => (
                <span key={index} className="inclusion-badge">{inclusion}</span>
              ))}
            </div>
          </div>

          <button className="btn-book-now" onClick={() => setIsModalOpen(true)}>Book This Package</button>
        </div>
      </div>

      {packageData.highlights && (
        <section className="detail-section">
          <h2>Highlights</h2>
          <ul className="highlights-list">
            {packageData.highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}

      {packageData.itinerary && (
        <section className="detail-section">
          <h2>Itinerary</h2>
          <div className="itinerary">
            {packageData.itinerary.map((day) => (
              <div key={day.day} className="itinerary-day">
                <div className="day-header">
                  <h3>Day {day.day}</h3>
                  <h4>{day.title}</h4>
                </div>
                <p>{day.description}</p>
                {day.meals && day.meals.length > 0 && (
                  <div className="meals-tags">
                    {day.meals.map((meal, index) => (
                      <span key={index} className="meal-badge">{meal}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageId={packageData?.id || 0}
        packageName={packageData?.title || ''}
      />
    </div>
  );
};

export default PackageDetail;

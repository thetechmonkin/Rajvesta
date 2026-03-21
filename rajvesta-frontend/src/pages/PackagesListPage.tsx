import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JourneyCard from '../components/common/JourneyCard';
import '../styles/PackagesListPage.css';

interface Package {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
}

/**
 * PackagesListPage Component
 * 
 * Displays filtered packages based on the selected category
 * Supports "traveller" and "best-sellers" categories
 */
const PackagesListPage = () => {
  const navigate = useNavigate();
  const { category = 'traveller' } = useParams<{ category?: string }>();

  const config = window.appConfig.START_YOUR_JOURNEY;
  const tabs = config.TABS;
  const cardData = config.CARDS;

  // Determine which key to use based on category slug
  const getCardKey = (categorySlug: string): 'byTraveller' | 'bestSellers' => {
    if (categorySlug === 'best-sellers') return 'bestSellers';
    return 'byTraveller';
  };

  const cardKey = getCardKey(category || 'traveller');
  const packages = useMemo(() => {
    return cardData[cardKey] || [];
  }, [cardKey, cardData]);

  const categoryTitle = useMemo(() => {
    const tab = tabs.find((t: any) => t.key === cardKey);
    return tab ? tab.label : 'Packages';
  }, [cardKey, tabs]);

  return (
    <div className="packages-list-page">
      <div className="packages-list-header">
        <button
          className="back-button"
          onClick={() => navigate('/')}
          aria-label="Go back to home"
        >
          ← Back to Home
        </button>
        <h1>{categoryTitle} Packages</h1>
        <p>Explore all our exclusive {categoryTitle.toLowerCase()} packages</p>
      </div>

      <div className="packages-list-container">
        <div className="packages-list-grid">
          {packages.length > 0 ? (
            packages.map((pkg: Package) => (
              <JourneyCard
                key={pkg.id}
                title={pkg.title}
                slug={pkg.slug}
                image={pkg.image}
                description={pkg.description}
              />
            ))
          ) : (
            <div className="no-packages">
              <p>No packages available in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PackagesListPage;

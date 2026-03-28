import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import JourneyCard from '../common/JourneyCard';
import '../../styles/StartYourJourney.css';

interface Tab {
  id: string;
  label: string;
  key: 'byTraveller' | 'bestSellers';
}

interface JourneyCardData {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
}

/**
 * StartYourJourney Component
 * 
 * Main section component for displaying categorized journey packages
 * Features:
 * - Tab-based filtering (extensible for more tabs)
 * - Card grid display with proper spacing
 * - View More button for tab-specific navigation
 * - Responsive design
 * - Accessibility features (keyboard navigation, ARIA labels)
 */
const StartYourJourney = () => {
  const navigate = useNavigate();
  
  // Load configuration from global config
  const config = window.appConfig.START_YOUR_JOURNEY;
  const tabs: Tab[] = config.TABS as Tab[];
  const cardData = config.CARDS;

  // State management
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);
  const [carouselPosition, setCarouselPosition] = useState<number>(0);

  // Memoized active tab data to prevent unnecessary re-renders
  const activeTabData = useMemo(() => {
    const activeTabConfig = tabs.find(tab => tab.id === activeTab);
    if (!activeTabConfig) return [];
    return cardData[activeTabConfig.key] || [];
  }, [activeTab, tabs, cardData]);

  // Memoized split for grid (if <= 4) and carousel (if > 4)
  const { gridCards, carouselCards } = useMemo(() => {
    if (activeTabData.length <= 4) {
      return {
        gridCards: activeTabData,
        carouselCards: [],
      };
    }
    return {
      gridCards: [],
      carouselCards: activeTabData,
    };
  }, [activeTabData]);

  /**
   * Handles tab change with proper event handling
   */
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setCarouselPosition(0);
  };

  /**
   * Handles View More button click
   * Navigates to tab-specific packages page and scrolls to top
   */
  const handleViewMore = () => {
    const activeTabConfig = tabs.find(tab => tab.id === activeTab);
    if (activeTabConfig) {
      const baseSlug = activeTabConfig.key === 'byTraveller' ? 'traveller' : 'best-sellers';
      // Scroll to top before navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Small delay to ensure scroll completes
      setTimeout(() => {
        navigate(`/packages/${baseSlug}`);
      }, 300);
    }
  };

  /**
   * Handles keyboard navigation for tabs (accessibility)
   */
  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    tabId: string
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTabChange(tabId);
    }
  };

  const handleCarouselNext = () => {
    const maxPosition = Math.max(0, carouselCards.length - 4);
    setCarouselPosition(prev => Math.min(prev + 1, maxPosition));
  };

  const handleCarouselPrev = () => {
    setCarouselPosition(prev => Math.max(prev - 1, 0));
  };

  return (
    <section className="start-your-journey-section">
      <div className="start-your-journey-container">
        {/* Section Title */}
        <div className="syj-header">
          <h2 className="syj-title">{config.SECTION_TITLE}</h2>
        </div>

        {/* Tabs Navigation */}
        <nav className="syj-tabs" role="tablist" aria-label="Journey package categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
              className={`syj-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Cards Grid - Shows first 4 or all if less than 5 */}
        <div
          id={`${activeTab}-panel`}
          role="tabpanel"
          aria-labelledby={`${activeTab}-tab`}
          className="syj-cards-section"
        >
          {/* Grid View - First 4 cards */}
          {gridCards.length > 0 && (
            <div className="syj-cards-grid">
              {gridCards.map((card: JourneyCardData) => (
                <JourneyCard
                  key={card.id}
                  title={card.title}
                  slug={card.slug}
                  image={card.image}
                  description={card.description}
                />
              ))}
            </div>
          )}

          {/* Carousel View - Cards beyond 4 */}
          {carouselCards.length > 0 && (
            <div className="syj-carousel-wrapper">
              <button
                className="syj-carousel-arrow syj-carousel-arrow-prev"
                onClick={handleCarouselPrev}
                disabled={carouselPosition === 0}
                aria-label="Previous cards"
              >
                &#10094;
              </button>

              <div className="syj-carousel-container">
                <div
                  className="syj-carousel"
                  style={{ transform: `translateX(calc(-${carouselPosition * (100 / 4)}% - ${carouselPosition * 30}px))` }}
                >
                  {carouselCards.map((card: JourneyCardData) => (
                    <div key={card.id} className="syj-carousel-item">
                      <JourneyCard
                        title={card.title}
                        slug={card.slug}
                        image={card.image}
                        description={card.description}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="syj-carousel-arrow syj-carousel-arrow-next"
                onClick={handleCarouselNext}
                disabled={carouselPosition >= Math.max(0, carouselCards.length - 4)}
                aria-label="Next cards"
              >
                &#10095;
              </button>
            </div>
          )}

          {/* No cards state */}
          {activeTabData.length === 0 && (
            <div className="syj-no-cards">
              <p>No packages available for this category.</p>
            </div>
          )}
        </div>

        {/* View More Button */}
        <div className="syj-footer">
          <button
            className="syj-view-more-btn"
            onClick={handleViewMore}
            aria-label={`View more ${activeTab} packages`}
          >
            View More
          </button>
        </div>
      </div>
    </section>
  );
};

export default StartYourJourney;

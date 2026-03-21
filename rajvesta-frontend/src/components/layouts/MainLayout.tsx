import { useState } from 'react';
import bannerImg from '../../assets/images/banner.png'
import '../../styles/MainLayout.css';
import PackageCard from '../common/PackageCard';
import BookingModal from '../ui/BookingModal';
import StartYourJourney from '../sections/StartYourJourney';
import '../../styles/Packages.css';
import '../../styles/StartYourJourney.css';


const MainLayout = () => {
  const packages = window.appConfig.CHAR_DHAM_PACKAGES;
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="main-layout">
      <section className="banner-section">
        {/* Background Image Wrapper */}
        <div className="banner-image-wrapper">
            <img src={bannerImg} alt="landing banner image" className="banner-image" />
        </div>

        {/* Text Content Overlay */}
        <div className="banner-content">
            {/* <span className="banner-subtitle">Luxury</span> */}
            <h1 className="banner-title">{window.appConfig.HOME_PAGE.PUNCH_LINE}</h1>
            <p className="banner-description">
              {window.appConfig.HOME_PAGE.SLOGAN_LINE1} <br /> {window.appConfig.HOME_PAGE.SLOGAN_LINE2}
            </p>
            <button className="banner-btn" onClick={() => setIsModalOpen(true)}>Enquire Now</button>
        </div>
      </section>

      {/* Start your Journey Section */}
      <StartYourJourney />

      {/* Packages Section */}
      <section className="packages-section">
        <div className="packages-container">
          {/* Section Header */}
          <div className="packages-header">
            <h2 className="packages-title">Explore Our Packages</h2>
            <p className="packages-subtitle">
              Choose from our curated collection of spiritual journeys and adventure packages
            </p>
          </div>

          {/* Packages Grid */}
          <div className="packages-grid">
            {packages.map((packageItem: any) => (
              <PackageCard key={packageItem.id} {...packageItem} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal - for banner enquire button */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageId={null}
      />
    </div>
  )
}

export default MainLayout
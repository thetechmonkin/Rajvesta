import { useState } from "react";
import bannerImg from "../../assets/images/banner.png";
import "../../styles/MainLayout.css";
import PackageCard from "../common/PackageCard";
import BookingModal from "../ui/BookingModal";
import StartYourJourney from "../sections/StartYourJourney";
import "../../styles/Packages.css";
import "../../styles/StartYourJourney.css";

const MainLayout = () => {
  console.log(window.appConfig)
  const packages = window.appConfig.CHAR_DHAM_PACKAGES;
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="main-layout">
      <section className="banner-section">
        {/* Background Image Wrapper */}
        <div className="banner-image-wrapper">
          <img
            src={bannerImg}
            alt="landing banner image"
            className="banner-image"
          />
        </div>

        {/* Text Content Overlay */}
        <div className="banner-content">
          {/* <span className="banner-subtitle">Luxury</span> */}
          <h1 className="banner-title">
            {window.appConfig.HOME_PAGE.PUNCH_LINE}
          </h1>
          <p className="banner-description">
            {window.appConfig.HOME_PAGE.SLOGAN_LINE1} <br />{" "}
            {window.appConfig.HOME_PAGE.SLOGAN_LINE2}
          </p>
          <button className="banner-btn" onClick={() => setIsModalOpen(true)}>
            Enquire Now
          </button>
        </div>
      </section>

      {/* Brief Intro */}
      <section className="intro-section">
        <div className="intro-container">
          <div className="intro-decorator-top"></div>

          <h2 className="intro-title">EVERY JOURNEY BEGINS WITH A FEELING</h2>

          <div className="intro-divider"></div>

          <div className="intro-content">
            <div className="intro-text-block">
              <p className="intro-text">
                The world spans across sacred peaks, spiritual valleys, and
                transformative landscapes. Yet too often, travel feels
                generic—templated tours and off-the-shelf itineraries that don't
                reflect who you are or how you wish to experience the world.
              </p>
            </div>

            <div className="intro-divider-small"></div>

            <div className="intro-highlight-box">
              <p className="intro-text intro-highlight-text">
                That's where Rajvesta differs. We are a curated luxury travel
                collective specializing in deeply personalized journeys—not
                templates, not mass-market packages.
              </p>
            </div>

            <div className="intro-divider-small"></div>

            <div className="intro-text-block">
              <p className="intro-text">
                Whether you're seeking spiritual awakening in the Himalayas, a
                multi-generational pilgrimage, or a solitary journey of
                self-discovery, we craft every detail around you. For years,
                we've been trusted to design transformative journeys across
                India's most sacred and breathtaking destinations.
              </p>
            </div>

            <div className="intro-divider-small"></div>

            <p className="intro-text intro-text-highlight">
              Let's begin. Let's create something meaningful.
            </p>
          </div>

          <div className="intro-decorator-bottom"></div>
        </div>
      </section>

      {/* Start your Journey Section */}
      <StartYourJourney />

      {/* Packages Section */}
      <section className="packages-section">
        <div className="packages-container">
          {/* Section Header */}
          <div className="packages-header">
            <h2 className="packages-title">Curated Spiritual Experiences</h2>
            <p className="packages-subtitle">
              Choose from our curated collection of spiritual journeys and
              packages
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

      {/* WHY RAJVESTA */}
      <section className="why-rajvesta-section">
        <div className="why-rajvesta-container">
          <div className="why-rajvesta-header">
            <h2 className="why-rajvesta-title">Why Rajvesta?</h2>
            <div className="why-rajvesta-divider"></div>
          </div>

          <div className="why-rajvesta-grid">
            {window.appConfig.WHY_RAJVESTA.FEATURES.map((feature: any) => (
              <div key={feature.id} className="why-rajvesta-card">
                <div className="why-rajvesta-icon">{feature.icon}</div>
                <h3 className="why-rajvesta-card-title">{feature.title}</h3>
                <p className="why-rajvesta-card-description">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* <div className="why-rajvesta-trustpilot">
            <span className="trustpilot-label">
              {window.appConfig.WHY_RAJVESTA.TRUSTPILOT.label}
            </span>
            <span className="trustpilot-stars">
              {'★'.repeat(window.appConfig.WHY_RAJVESTA.TRUSTPILOT.stars)} 
            </span>
            <span className="trustpilot-rating">
              {window.appConfig.WHY_RAJVESTA.TRUSTPILOT.rating}
            </span>
            <span className="trustpilot-text">
              {window.appConfig.WHY_RAJVESTA.TRUSTPILOT.text}
            </span>
          </div> */}
        </div>
      </section>

      {/* YOU HAVE QUESTIONS WE HAVE ANSWERS */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            {window.appConfig.CTA_SECTION.TITLE}
          </h2>
          <p className="cta-subtitle">
            {window.appConfig.CTA_SECTION.SUBTITLE}
          </p>
          <p className="cta-description">
            {window.appConfig.CTA_SECTION.DESCRIPTION}
          </p>
          <button className="cta-button" onClick={() => setIsModalOpen(true)}>
            {window.appConfig.CTA_SECTION.CTA_TEXT}
          </button>
        </div>
      </section>

      {/* Booking Modal - for banner enquire button */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageId={null}
      />
    </div>
  );
};

export default MainLayout;

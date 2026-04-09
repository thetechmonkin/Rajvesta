import { useState } from "react";
import { Link } from "react-router-dom";
// import bannerImg from "../../assets/images/banner.png";
// import bannerImgNew from "../../assets/images/banner2.jpeg"
import bannerImgNew2 from "../../assets/images/banner3.jpeg"
import bannerMobile from "../../assets/images/banner-mobile.jpeg"
import kerlaImg from "../../assets/images/kerla-culture.jpeg";
import badrinathImg from "../../assets/images/badrinath_tile.png";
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
          <picture>
            <source media="(max-width: 768px)" srcSet={bannerMobile} />
            <img
              src={bannerImgNew2}
              alt="landing banner image"
              className="banner-image"
            />
          </picture>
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
            DESIGN MY JOURNEY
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

      <div className="stars-section-divider"></div>

      {/* WHY WE DO WHAT WE DO */}
      <section className="why-we-do-section">
        <div className="why-we-do-container">
          <div className="why-we-do-text">
            <h2 className="why-we-do-title">OUR REASON FOR BEING</h2>
            <div className="why-we-do-divider"></div>
            <p className="why-we-do-lead">
              Rajvesta was born from a simple belief—<br />
              that travel, in its purest form, is an art of living.
            </p>
            <p className="why-we-do-body">
              Once, journeys were not hurried obligations, but meaningful passages—crafted with intention, rich with culture, and deeply personal in their experience. Today, that essence has been replaced by noise, repetition, and fleeting moments designed for display rather than memory.
            </p>
            <p className="why-we-do-accent">We exist to restore what has been lost.</p>
            <p className="why-we-do-body">
              At Rajvesta, we do not follow predefined routes or conventional structures. Each journey is thoughtfully curated, shaped around the desires, emotions, and individuality of those who travel with us. From intimate escapes to cultural immersions, every experience is designed to feel effortless, personal, and enduring.
            </p>
            <p className="why-we-do-body">
              Our idea of luxury is not defined by excess, but by refinement, authenticity, and quiet excellence. It is found in spaces that feel like home, in moments that unfold naturally, and in experiences that leave a lasting imprint on the soul.
            </p>
            <p className="why-we-do-body">
              Rajvesta is not merely a service.<br />
              It is a legacy in the making—where travel returns to its rightful place as one of life's most meaningful pursuits.
            </p>
            <p className="why-we-do-body">
              In the years ahead, as the world moves away from superficial travel, we stand committed to defining a new standard—where journeys are not escapes, but transformations.
            </p>
            <p className="why-we-do-closing">
              Because in the end, travel is not about where you go.<br />
              <span>It is about who you become along the way.</span>
            </p>
          </div>
          <div className="why-we-do-image-wrap">
            <img src={kerlaImg} alt="Kerala culture" className="why-we-do-image" />
          </div>
        </div>
      </section>

      {/* GET INSPIRED */}
      <div className="stars-section-divider"></div>

      <section className="get-inspired-section">
        <div className="get-inspired-container">
          <div className="get-inspired-image-wrap">
            <img src={badrinathImg} alt="Badrinath — sacred Himalayan destination" className="get-inspired-image" />
          </div>
          <div className="why-we-do-text">
            <p className="get-inspired-eyebrow">Our Guide to Luxury Travel</p>
            <h2 className="why-we-do-title">The Luxury Travel Experts</h2>
            <div className="why-we-do-divider"></div>
            <p className="why-we-do-lead">
              We create bespoke luxury holidays for people who want more than just beautiful places.
            </p>
            <p className="why-we-do-body">
              For some, luxury is hiking in peaceful solitude through a remote corner of the Himalayas, where silence is the experience. For others, it's the freedom of exploring sacred India aboard a private caravan, moving between hidden temples at your own pace. It might mean gathering the family in a secluded estate in the Western Ghats, or beginning married life on an exclusive heritage honeymoon in Rajasthan.
            </p>
            <p className="why-we-do-body">
              Every journey we create is shaped around you. Our luxury travel advisors design tailor-made holidays with care, insight, and emotional intelligence — bringing together exceptional places, seamless planning, and human expertise to create experiences that feel effortless and meaningful.
            </p>
            <p className="why-we-do-closing">
              This is luxury travel with intention. Thoughtfully planned. Impeccably delivered.<br />
              <span>And designed to stay with you long after you return.</span>
            </p>
            <Link to="/blogs" target="_blank" rel="noopener noreferrer" className="get-inspired-btn">Continue Reading</Link>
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

          {/* <div className="why-rajvesta-trust pilot">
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

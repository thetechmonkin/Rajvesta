import bannerImg from '../../assets/images/banner.png'
import '../../styles/MainLayout.css';


const MainLayout = () => {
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
            <h1 className="banner-title">Refined. Reserved. Remarkable.</h1>
            <p className="banner-description">
              Embark on a Divine Journey to the <br /> Himalayas in Unstained Comfort
            </p>
            <button className="banner-btn">Enquire Now</button>
        </div>
      </section>
    </div>
  )
}

export default MainLayout
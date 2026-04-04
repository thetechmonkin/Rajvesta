import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import '../../styles/Header.css';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if navbar should be visible
  const isHomePage = location.pathname === '/';
  const shouldBeVisible = !isHomePage || isScrolled;

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`header ${shouldBeVisible ? 'scrolled' : 'transparent'}`}>
      <div className="container">
        {/* Logo */}
        <Link to="/" className="logo">RAJVESTA</Link>

        {/* Desktop Navigation */}
        <nav className="desktopNav">
          <Link to="/blogs" target="_blank" rel="noopener noreferrer" className="navLink">GET INSPIRED</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="hamburger" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobileNav ${isMobileMenuOpen ? 'open' : ''}`}>
        <Link to="/blogs" className="mobileNavLink" onClick={toggleMenu}>GET INSPIRED</Link>
        <button className="mobileEnquireBtn">ENQUIRE NOW</button>
      </div>
    </header>
  );
};

export default Header;
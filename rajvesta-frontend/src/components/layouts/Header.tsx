import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
        <a href="/" className="logo">RAJVESTA</a>

        {/* Desktop Navigation */}
        <nav className="desktopNav">
          <a href="/blogs" className="navLink">GET INSPIRED</a>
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
        <a href="#about" className="mobileNavLink" onClick={toggleMenu}>ABOUT</a>
        <button className="mobileEnquireBtn">ENQUIRE NOW</button>
      </div>
    </header>
  );
};

export default Header;
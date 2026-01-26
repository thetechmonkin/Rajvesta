import { useState } from 'react';
import '../../styles/Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        {/* Logo */}
        <div className="logo">RAJVESTA</div>

        {/* Desktop Navigation */}
        <nav className="desktopNav">
          <a href="#about" className="navLink">ABOUT</a>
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
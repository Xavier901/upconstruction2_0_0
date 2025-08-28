import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  const toggleMobileNav = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  useEffect(() => {
    // Close mobile nav when route changes
    setIsMobileNavOpen(false);
  }, [location]);

  useEffect(() => {
    // Add or remove no-scroll class to body based on mobile nav state
    if (isMobileNavOpen) {
      document.body.classList.add('mobile-nav-active');
    } else {
      document.body.classList.remove('mobile-nav-active');
    }
  }, [isMobileNavOpen]);

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <Link to="/" className="logo d-flex align-items-center">
          <h1 className="sitename">BuildMaster</h1> 
          <span>.</span>
        </Link>

        <nav id="navmenu" className={`navmenu ${isMobileNavOpen ? 'mobile-nav-active' : ''}`}>
          <ul>
            <li><Link to="/" className={isActive('/')} onClick={() => setIsMobileNavOpen(false)}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about')} onClick={() => setIsMobileNavOpen(false)}>About</Link></li>
            <li><Link to="/services" className={isActive('/services')} onClick={() => setIsMobileNavOpen(false)}>Services</Link></li>
            <li><Link to="/projects" className={isActive('/projects')} onClick={() => setIsMobileNavOpen(false)}>Projects</Link></li>
            <li><Link to="/blog" className={isActive('/blog')} onClick={() => setIsMobileNavOpen(false)}>Blog</Link></li>
            <li className="dropdown">
              <Link to="#" onClick={(e) => {
                e.preventDefault();
                const dropdown = e.target.closest('.dropdown');
                if (dropdown) dropdown.classList.toggle('dropdown-active');
              }}>
                <span>More</span> <i className="bi bi-chevron-down toggle-dropdown"></i>
              </Link>
              <ul>
                <li><Link to="/careers" onClick={() => setIsMobileNavOpen(false)}>Careers</Link></li>
                <li><Link to="/sustainability" onClick={() => setIsMobileNavOpen(false)}>Sustainability</Link></li>
                <li><Link to="/safety" onClick={() => setIsMobileNavOpen(false)}>Safety</Link></li>
                <li><Link to="/suppliers" onClick={() => setIsMobileNavOpen(false)}>Suppliers</Link></li>
              </ul>
            </li>
            <li><Link to="/contact" className={isActive('/contact')} onClick={() => setIsMobileNavOpen(false)}>Contact</Link></li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-x" onClick={toggleMobileNav}></i>
        </nav>

        <i className="mobile-nav-toggle d-xl-none bi bi-list" onClick={toggleMobileNav}></i>
      </div>
    </header>
  );
};

export default Header;
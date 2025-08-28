import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="footer" className="footer dark-background">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <Link to="/" className="logo d-flex align-items-center">
              <span className="sitename">BuildMaster</span>
            </Link>
            <div className="footer-contact pt-3">
              <p>123 Construction Avenue</p>
              <p>New York, NY 10001</p>
              <p className="mt-3"><strong>Phone:</strong> <span>+1 555 123 4567</span></p>
              <p><strong>Email:</strong> <span>info@buildmaster.com</span></p>
            </div>
            <div className="social-links d-flex mt-4">
              <a href="/"><i className="bi bi-twitter-x"></i></a>
              <a href="/"><i className="bi bi-facebook"></i></a>
              <a href="/"><i className="bi bi-instagram"></i></a>
              <a href="/"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services">General Contracting</Link></li>
              <li><Link to="/services/:2">Design-Build</Link></li>
              <li><Link to="/services/:3">Construction Management</Link></li>
              <li><Link to="/services/:4">Renovation</Link></li>
              <li><Link to="/services/:5">Facility Maintenance</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Specializations</h4>
            <ul>
              <li><Link to="/projects">Residential Construction</Link></li>
              <li><Link to="/projects">Commercial Buildings</Link></li>
              <li><Link to="/projects">Industrial Facilities</Link></li>
              <li><Link to="/projects">Historical Restoration</Link></li>
              <li><Link to="/projects">Sustainable Building</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/sustainability">Sustainability</Link></li>
              <li><Link to="/safety">Safety</Link></li>
              <li><Link to="/suppliers">Suppliers</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container copyright text-center mt-4">
        <p>© <span>Copyright</span> <strong className="px-1 sitename">BuildMaster Construction</strong> <span>All Rights Reserved</span></p>
        <div className="credits">
          Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
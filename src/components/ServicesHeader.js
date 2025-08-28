import React from 'react';
import { Link } from 'react-router-dom';

const ServicesHeader = () => {
  return (
    <div className="page-title dark-background" style={{backgroundImage: "url(assets/img/page-title-bg.jpg)"}}>
      <div className="container position-relative">
        <h1>Our Services</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="current">Services</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ServicesHeader;
import React from 'react';
import { Link } from 'react-router-dom';
import page_title_bg from '../../assets/img/page-title-bg.jpg'

const AboutHeader = () => {
  return (
    <div className="page-title dark-background" style={{ backgroundImage: `url(${page_title_bg})` }}>
      <div className="container position-relative">
        <h1>About Us</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="current">About</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default AboutHeader;
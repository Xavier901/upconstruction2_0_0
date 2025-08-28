import React from 'react';
import { Link } from 'react-router-dom';

const ContactHeader = () => {
  return (
    <div className="page-title dark-background" style={{backgroundImage: "url(https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80)"}}>
      <div className="container position-relative">
        <h1>Contact Us</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="current">Contact</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ContactHeader;
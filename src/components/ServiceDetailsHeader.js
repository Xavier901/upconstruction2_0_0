import React from 'react';
import { Link } from 'react-router-dom';

const ServiceDetailsHeader = ({ serviceId }) => {
  const getServiceTitle = (id) => {
    const services = {
      1: "General Contracting",
      2: "Design-Build Services",
      3: "Architectural Design",
      4: "Construction Management",
      5: "Site Preparation",
      6: "Facility Maintenance"
    };
    return services[id] || "Construction Service";
  };

  return (
    <div className="page-title dark-background" style={{backgroundImage: "url(https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80)"}}>
      <div className="container position-relative">
        <h1>{getServiceTitle(serviceId)} Details</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li className="current">{getServiceTitle(serviceId)}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ServiceDetailsHeader;
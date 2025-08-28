import React from 'react';
import { Link } from 'react-router-dom';

const ServicesList = ({ currentServiceId }) => {
  const services = [
    { id: 1, title: "General Contracting" },
    { id: 2, title: "Design-Build Services" },
    { id: 3, title: "Architectural Design" },
    { id: 4, title: "Construction Management" },
    { id: 5, title: "Site Preparation" },
    { id: 6, title: "Facility Maintenance" }
  ];

  return (
    <div className="services-list">
      {services.map(service => (
        <Link
          key={service.id}
          to={`/services/${service.id}`}
          className={currentServiceId === service.id ? 'active' : ''}
        >
          {service.title}
        </Link>
      ))}
    </div>
  );
};

export default ServicesList;
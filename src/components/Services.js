import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: "fa-solid fa-mountain-city",
      title: "General Contracting",
      description: "Full-service contracting with project management, subcontractor coordination, and quality control for seamless project execution."
    },
    {
      id: 2,
      icon: "fa-solid fa-arrow-up-from-ground-water",
      title: "Design-Build Services",
      description: "Integrated approach combining design and construction expertise for efficient project delivery and cost savings."
    },
    {
      id: 3,
      icon: "fa-solid fa-compass-drafting",
      title: "Architectural Design",
      description: "Creative and functional design solutions that balance aesthetics, functionality, and budget considerations."
    },
    {
      id: 4,
      icon: "fa-solid fa-trowel-bricks",
      title: "Construction Management",
      description: "Professional oversight of all construction phases ensuring projects are completed on time and within budget."
    },
    {
      id: 5,
      icon: "fa-solid fa-helmet-safety",
      title: "Site Preparation",
      description: "Comprehensive land development services including grading, excavation, and utility installation."
    },
    {
      id: 6,
      icon: "fa-solid fa-arrow-up-from-ground-water",
      title: "Facility Maintenance",
      description: "Ongoing maintenance and repair services to keep your property in optimal condition long after construction is complete."
    }
  ];

  return (
    <section id="services" className="services section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Services</h2>
        <p>Comprehensive construction solutions from concept to completion</p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {services.map((service, index) => (
            <div key={service.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
              <div className="service-item position-relative">
                <div className="icon">
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to={`/services/${service.id}`} className="readmore stretched-link">
                  Read more <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
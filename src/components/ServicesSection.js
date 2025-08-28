import React from 'react';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  const services = [
    {
      icon: "fa-solid fa-mountain-city",
      title: "General Contracting",
      description: "Comprehensive construction management services from planning to completion, ensuring projects are delivered on time and within budget.",
      delay: 100
    },
    {
      icon: "fa-solid fa-arrow-up-from-ground-water",
      title: "Design-Build Services",
      description: "Integrated approach combining architectural design and construction expertise for streamlined project delivery and cost efficiency.",
      delay: 200
    },
    {
      icon: "fa-solid fa-compass-drafting",
      title: "Architectural Design",
      description: "Creative and functional design solutions that balance aesthetics, functionality, and budget considerations for optimal results.",
      delay: 300
    },
    {
      icon: "fa-solid fa-trowel-bricks",
      title: "Construction Management",
      description: "Professional oversight of all construction phases ensuring quality control, safety compliance, and efficient resource management.",
      delay: 400
    },
    {
      icon: "fa-solid fa-helmet-safety",
      title: "Site Preparation",
      description: "Comprehensive land development services including grading, excavation, utility installation, and foundation preparation.",
      delay: 500
    },
    {
      icon: "fa-solid fa-arrow-up-from-ground-water",
      title: "Facility Maintenance",
      description: "Ongoing maintenance and repair services to keep your property in optimal condition long after construction is complete.",
      delay: 600
    }
  ];

  return (
    <section id="services" className="services section light-background">
      <div className="container">
        <div className="row gy-4">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={service.delay}>
              <div className="service-item position-relative">
                <div className="icon">
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/service-details" className="readmore stretched-link">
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

export default ServicesSection;
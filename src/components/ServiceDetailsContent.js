import React from 'react';
import ServicesList from './ServicesList';

const ServiceDetailsContent = ({ serviceId }) => {
  // In ServiceDetailsContent.js
const serviceDetails = {
  1: {
    title: "General Contracting",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Comprehensive construction management services from planning to completion, ensuring projects are delivered on time and within budget.",
    features: [
      "Project planning and scheduling",
      "Budget management and cost control",
      "Subcontractor coordination",
      "Quality assurance and safety compliance",
      "Timeline management and reporting"
    ],
    content: [
      "Our general contracting services provide end-to-end management of your construction project. We handle every aspect from initial planning to final completion, ensuring seamless execution and exceptional results.",
      "With decades of experience in the construction industry, our team brings expertise in managing complex projects of all sizes. We prioritize communication, transparency, and quality in every project we undertake.",
      "We utilize advanced project management tools and methodologies to keep your project on track and within budget. Our comprehensive approach ensures that all aspects of your construction project are properly coordinated and executed."
    ]
  },
  2: {
    title: "Design-Build Services",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Integrated approach combining architectural design and construction expertise for streamlined project delivery.",
    features: [
      "Single-point responsibility",
      "Integrated design and construction",
      "Faster project delivery",
      "Cost efficiency",
      "Enhanced collaboration"
    ],
    content: [
      "Our design-build approach streamlines the construction process by combining architectural design and construction services under one roof.",
      "This integrated method reduces costs, shortens timelines, and improves communication throughout your project."
    ]
  },
  3: {
    title: "Architectural Design",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Creative and functional design solutions that balance aesthetics, functionality, and budget considerations.",
    features: [
      "Custom architectural solutions",
      "3D modeling and visualization",
      "Sustainable design principles",
      "Space planning and optimization",
      "Building code compliance"
    ],
    content: [
      "Our architectural design services create functional, aesthetically pleasing spaces that maximize value and meet your specific needs.",
      "We combine creative vision with practical expertise to deliver designs that are both beautiful and buildable."
    ]
  },
  4: {
    title: "Construction Management",
    image: "https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Professional oversight of all construction phases ensuring quality control, safety compliance, and efficient resource management.",
    features: [
      "Project oversight and coordination",
      "Quality control protocols",
      "Safety management",
      "Budget monitoring",
      "Schedule management"
    ],
    content: [
      "Our construction management services ensure that your project is completed to the highest standards of quality and safety.",
      "We provide expert oversight throughout the construction process, managing resources efficiently and maintaining clear communication."
    ]
  },
  5: {
    title: "Site Preparation",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Comprehensive land development services including grading, excavation, and utility installation.",
    features: [
      "Site clearing and grading",
      "Excavation and earthwork",
      "Utility installation",
      "Drainage solutions",
      "Erosion control"
    ],
    content: [
      "Proper site preparation is crucial for any successful construction project. Our team handles all aspects of land development.",
      "We ensure your site is properly prepared with the right infrastructure in place for your building project."
    ]
  },
  6: {
    title: "Facility Maintenance",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    description: "Ongoing maintenance and repair services to keep your property in optimal condition long after construction is complete.",
    features: [
      "Preventive maintenance",
      "Emergency repairs",
      "System upgrades",
      "Facility inspections",
      "Maintenance scheduling"
    ],
    content: [
      "Our facility maintenance services ensure your property remains in excellent condition for years to come.",
      "We provide comprehensive maintenance solutions to protect your investment and extend the life of your facility."
    ]
  }
};

  const service = serviceDetails[serviceId] || serviceDetails[1];

  return (
    <section id="service-details" className="service-details section">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <ServicesList currentServiceId={serviceId} />
            
            <h4>Why Choose Our {service.title}?</h4>
            <p>With years of experience and a commitment to excellence, we deliver construction solutions that stand the test of time and exceed client expectations.</p>
          </div>

          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
            <img src={service.image} alt={service.title} className="img-fluid services-img" />
            <h3>{service.title} Excellence</h3>
            <p>{service.description}</p>
            
            <ul>
              {service.features.map((feature, index) => (
                <li key={index}><i className="bi bi-check-circle"></i> <span>{feature}</span></li>
              ))}
            </ul>
            
            {service.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            
            <div className="service-cta mt-4">
              <h4>Ready to Get Started?</h4>
              <p>Contact us today to discuss your project and learn how our {service.title} services can bring your vision to life.</p>
              <a href="/contact" className="btn btn-primary">Get a Free Consultation</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailsContent;
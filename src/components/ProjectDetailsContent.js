import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProjectDetailsContent = ({ projectId }) => {
  useEffect(() => {
    // Initialize Swiper if available
    if (window.Swiper) {
      const swiperConfig = {
        loop: true,
        speed: 600,
        autoplay: {
          delay: 5000
        },
        slidesPerView: "auto",
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev"
        },
        pagination: {
          el: ".swiper-pagination",
          type: "bullets",
          clickable: true
        }
      };
      
      new window.Swiper('.portfolio-details-slider', swiperConfig);
    }
  }, []);

  const projectDetails = {
    1: {
      title: "Office Complex Renovation",
      category: "Commercial Remodeling",
      client: "Global Business Solutions Inc.",
      date: "June 15, 2023",
      duration: "12 months",
      size: "85,000 sq ft",
      location: "Downtown Business District",
      images: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
      ],
      description: "Complete modernization of a 12-story commercial building with state-of-the-art facilities and sustainable design features.",
      details: [
        "Complete interior demolition and reconstruction",
        "Facade restoration and modernization",
        "HVAC and electrical system upgrades",
        "Smart building technology integration",
        "LEED certification compliance",
        "Tenant improvement coordination"
      ],
      testimonial: {
        text: "BuildMaster Construction delivered exceptional quality on our office complex renovation. Their attention to detail and project management skills ensured we stayed on schedule and within budget. The modernized space has significantly improved our workplace environment and operational efficiency.",
        author: "Sarah Johnson",
        position: "Facility Manager",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
      }
    },
    2: {
      title: "Luxury Residential Towers",
      category: "Residential Construction",
      client: "Prestige Developments",
      date: "March 10, 2022",
      duration: "24 months",
      size: "300,000 sq ft",
      location: "Waterfront Development",
      images: [
        "https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1600566753052-d04bc2ca2c1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
      ],
      description: "Construction of twin 25-story luxury apartment buildings with premium amenities and waterfront views.",
      details: [
        "Reinforced concrete structure",
        "High-end finishes and fixtures",
        "Rooftop amenities and pools",
        "Underground parking facility",
        "Landscaped courtyards",
        "Smart home technology"
      ]
    },
    // Add details for other projects (3-12) following the same structure
  };

  const project = projectDetails[projectId] || projectDetails[1];

  return (
    <section id="project-details" className="project-details section">
      <div className="container" data-aos="fade-up">
        {/* Image Slider */}
        <div className="portfolio-details-slider swiper">
          <div className="swiper-wrapper align-items-center">
            {project.images.map((image, index) => (
              <div key={index} className="swiper-slide">
                <img src={image} alt={`${project.title} - View ${index + 1}`} />
              </div>
            ))}
          </div>
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
          <div className="swiper-pagination"></div>
        </div>

        <div className="row justify-content-between gy-4 mt-4">
          {/* Project Description */}
          <div className="col-lg-8" data-aos="fade-up">
            <div className="portfolio-description">
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <h4>Project Details</h4>
              <ul>
                {project.details.map((detail, index) => (
                  <li key={index}><i className="bi bi-check-circle"></i> {detail}</li>
                ))}
              </ul>

              {project.testimonial && (
                <div className="testimonial-item">
                  <p>
                    <i className="bi bi-quote quote-icon-left"></i>
                    <span>{project.testimonial.text}</span>
                    <i className="bi bi-quote quote-icon-right"></i>
                  </p>
                  <div>
                    <img src={project.testimonial.image} className="testimonial-img" alt={project.testimonial.author} />
                    <h3>{project.testimonial.author}</h3>
                    <h4>{project.testimonial.position}</h4>
                  </div>
                </div>
              )}

              <h4>Project Impact</h4>
              <p>
                This project has significantly contributed to the urban landscape, providing modern facilities
                that meet the highest standards of quality and sustainability. Our team implemented innovative
                construction techniques to minimize environmental impact while maximizing efficiency and durability.
              </p>

              <p>
                The successful completion of this project demonstrates our commitment to excellence and our
                ability to handle complex construction challenges while maintaining strict adherence to timelines
                and budgets.
              </p>
            </div>
          </div>

          {/* Project Information Sidebar */}
          <div className="col-lg-3" data-aos="fade-up" data-aos-delay="100">
            <div className="portfolio-info">
              <h3>Project Information</h3>
              <ul>
                <li><strong>Category</strong> {project.category}</li>
                <li><strong>Client</strong> {project.client}</li>
                <li><strong>Completion Date</strong> {project.date}</li>
                <li><strong>Project Duration</strong> {project.duration}</li>
                <li><strong>Project Size</strong> {project.size}</li>
                <li><strong>Location</strong> {project.location}</li>
                <li>
                  <Link to="/contact" className="btn-visit align-self-start">
                    Start Your Project
                  </Link>
                </li>
              </ul>
            </div>

            <div className="portfolio-cta mt-4">
              <h4>Ready to Start Your Project?</h4>
              <p>Contact us today to discuss how we can bring your vision to life with the same excellence demonstrated in this project.</p>
              <Link to="/contact" className="btn btn-primary">Get Free Consultation</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetailsContent;
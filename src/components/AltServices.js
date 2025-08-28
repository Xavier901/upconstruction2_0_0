import React from 'react';
import { Link } from 'react-router-dom';
import altservices from '../assets/img/alt-services.jpg'

const AltServices = () => {
  const features = [
    {
      icon: "bi bi-easel",
      title: "Innovative Design Solutions",
      description: "Our team utilizes the latest design technologies to create innovative, functional spaces that meet your specific requirements and vision."
    },
    {
      icon: "bi bi-patch-check",
      title: "Quality Assurance",
      description: "Rigorous quality control processes ensure that every aspect of your project meets the highest standards of craftsmanship and durability."
    },
    {
      icon: "bi bi-brightness-high",
      title: "Sustainable Building Practices",
      description: "We incorporate environmentally friendly materials and energy-efficient systems to reduce environmental impact and operating costs."
    },
    {
      icon: "bi bi-brightness-high",
      title: "Project Transparency",
      description: "Regular updates, detailed reporting, and open communication keep you informed throughout every phase of your project."
    }
  ];

  return (
    <section id="alt-services" className="alt-services section">
      <div className="container">
        <div className="row justify-content-around gy-4">
          <div className="features-image col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <img src={altservices} alt="Construction team meeting" />
          </div>

          <div className="col-lg-5 d-flex flex-column justify-content-center" data-aos="fade-up" data-aos-delay="200">
            <h3>Why Choose BuildMaster Construction?</h3>
            <p>With decades of experience and a commitment to excellence, we deliver construction solutions that stand the test of time. Our client-focused approach ensures that your vision becomes reality with minimal stress and maximum value.</p>

            {features.map((feature, index) => (
              <div key={index} className="icon-box d-flex position-relative" data-aos="fade-up" data-aos-delay={(index + 3) * 100}>
                <i className={feature.icon + " flex-shrink-0"}></i>
                <div>
                  <h4><Link to="" className="stretched-link">{feature.title}</Link></h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AltServices;
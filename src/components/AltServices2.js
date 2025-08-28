import React from 'react';
import features_3_2 from '../assets/img/features-3-2.jpg'


const AltServices2 = () => {
  return (
    <section id="alt-services-2" className="alt-services-2 section">
      <div className="container">
        <div className="row justify-content-around gy-4">
          <div className="col-lg-6 d-flex flex-column justify-content-center order-2 order-lg-1" data-aos="fade-up" data-aos-delay="100">
            <h3>Innovative Construction Approaches</h3>
            <p>We embrace modern construction methodologies and technologies to deliver superior results. Our innovative approaches ensure efficiency, sustainability, and value in every project we undertake.</p>

            <div className="row">
              <div className="col-lg-6 icon-box d-flex">
                <i className="bi bi-easel flex-shrink-0"></i>
                <div>
                  <h4>Design-Build Method</h4>
                  <p>Integrated approach that combines design and construction expertise for streamlined project delivery.</p>
                </div>
              </div>

              <div className="col-lg-6 icon-box d-flex">
                <i className="bi bi-patch-check flex-shrink-0"></i>
                <div>
                  <h4>BIM Technology</h4>
                  <p>Advanced Building Information Modeling for precise planning and clash detection before construction begins.</p>
                </div>
              </div>

              <div className="col-lg-6 icon-box d-flex">
                <i className="bi bi-brightness-high flex-shrink-0"></i>
                <div>
                  <h4>Lean Construction</h4>
                  <p>Efficiency-focused methodologies that minimize waste and maximize value throughout the construction process.</p>
                </div>
              </div>

              <div className="col-lg-6 icon-box d-flex">
                <i className="bi bi-brightness-high flex-shrink-0"></i>
                <div>
                  <h4>Prefabrication</h4>
                  <p>Off-site component manufacturing for improved quality control and accelerated project timelines.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="features-image col-lg-5 order-1 order-lg-2" data-aos="fade-up" data-aos-delay="200">
            <img src={features_3_2} alt="Construction Innovation" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AltServices2;
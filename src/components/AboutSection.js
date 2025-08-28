import React from 'react';
import about from '../assets/img/about.jpg'


const AboutSection = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="row position-relative">
          <div className="col-lg-7 about-img" data-aos="zoom-out" data-aos-delay="200">
            <img src={about} alt="BuildMaster Construction Team" />
          </div>

          <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
            <h2 className="inner-title">Building Excellence Since 1988</h2>
            <div className="our-story">
              <h4>Est. 1988</h4>
              <h3>Our Story</h3>
              <p>For over three decades, BuildMaster Construction has been at the forefront of the construction industry, delivering exceptional projects that stand the test of time. Our journey began with a simple vision: to create structures that combine functionality, beauty, and sustainability.</p>
              <ul>
                <li><i className="bi bi-check-circle"></i> <span>Licensed and fully insured construction services</span></li>
                <li><i className="bi bi-check-circle"></i> <span>Commitment to sustainable building practices</span></li>
                <li><i className="bi bi-check-circle"></i> <span>Advanced project management technology</span></li>
              </ul>
              <p>Today, we continue to innovate while maintaining the core values that have defined our company since the beginning: integrity, quality, and client satisfaction.</p>

              <div className="watch-video d-flex align-items-center position-relative">
                <i className="bi bi-play-circle"></i>
                <a href="https://www.youtube.com/watch?v=LXb3EKWsInQ" className="glightbox stretched-link">Watch Our Story</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
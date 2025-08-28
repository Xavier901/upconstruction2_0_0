import React from 'react';
import { Link } from 'react-router-dom';

import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

// import hero_carousel_1 from '../assets/img/hero-carousel/hero-carousel-1.jpg'
import hero_carousel_2 from '../assets/img/hero-carousel/hero-carousel-2.jpg'
import hero_carousel_3 from '../assets/img/hero-carousel/hero-carousel-3.jpg'
import hero_carousel_4 from '../assets/img/hero-carousel/hero-carousel-4.jpg'
import hero_carousel_5 from '../assets/img/hero-carousel/hero-carousel-5.jpg'

import hero_carousel_1 from '../assets/img/hero-carousel/hero-carousel-1.jpg'



const Hero = () => {
  return (
    <section id="hero" className="hero section dark-background">
      <div className="info d-flex align-items-center">
        <div className="container">
          <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="100">
            <div className="col-lg-8 text-center">
              <h2>Building Dreams, Crafting Excellence</h2>
              <p>
                With over 25 years of experience, BuildMaster Construction delivers exceptional quality in residential,
                commercial, and industrial construction projects. Our commitment to excellence and attention to detail
                sets us apart in the industry.
              </p>
              <Link to="/contact" className="btn-get-started">
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Carousel fade interval={5000}>
        <Carousel.Item>
          <img className="d-block w-100" src={hero_carousel_1} alt="Modern building construction" style={{ height: '100vh', objectFit: 'cover' }} />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={hero_carousel_2} alt="Construction team planning" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={hero_carousel_3} alt="Architectural design" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={hero_carousel_4} alt="Construction site" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={hero_carousel_5} alt="Completed building project" />
        </Carousel.Item>
      </Carousel>
    </section>
  );
};

export default Hero;

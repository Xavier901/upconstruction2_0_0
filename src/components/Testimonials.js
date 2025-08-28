import React, { useEffect } from 'react';
import testimonials_1 from '../assets/img/testimonials/testimonials-1.jpg'
import testimonials_2 from '../assets/img/testimonials/testimonials-2.jpg'
import testimonials_3 from '../assets/img/testimonials/testimonials-3.jpg'
import testimonials_4 from '../assets/img/testimonials/testimonials-4.jpg'
import testimonials_5 from '../assets/img/testimonials/testimonials-5.jpg'

const Testimonials = () => {
  useEffect(() => {
    // Initialize Swiper
    const initSwiper = () => {
      if (window.Swiper) {
        new window.Swiper('.init-swiper', {
          loop: true,
          speed: 600,
          autoplay: {
            delay: 5000,
          },
          slidesPerView: 'auto',
          pagination: {
            el: '.swiper-pagination',
            type: 'bullets',
            clickable: true
          },
          breakpoints: {
            320: {
              slidesPerView: 1,
              spaceBetween: 40
            },
            1200: {
              slidesPerView: 2,
              spaceBetween: 20
            }
          }
        });
      }
    };

    initSwiper();
  }, []);

  const testimonials = [
    {
      name: "Robert Johnson",
      position: "Property Developer",
      image: testimonials_1,
      content: "BuildMaster Construction delivered exceptional quality on our commercial complex. Their attention to detail and project management skills ensured we stayed on schedule and within budget. I would highly recommend them for any construction project."
    },
    {
      name: "Sarah Williams",
      position: "Homeowner",
      image: testimonials_2,
      content: "We hired BuildMaster for a complete home renovation, and we couldn't be happier with the results. The team was professional, communicative, and the craftsmanship exceeded our expectations. They transformed our outdated house into our dream home."
    },
    {
      name: "Michael Chen",
      position: "Business Owner",
      image: testimonials_3,
      content: "As a restaurant owner, I needed a contractor who understood the unique requirements of commercial food service spaces. BuildMaster delivered a beautiful, functional space that has received countless compliments from our customers."
    },
    {
      name: "Jennifer Martinez",
      position: "Facility Manager",
      image: testimonials_4,
      content: "The BuildMaster team handled our office expansion with professionalism and expertise. They minimized disruption to our daily operations and delivered a beautiful space that has improved our workplace environment significantly."
    },
    {
      name: "David Wilson",
      position: "Real Estate Investor",
      image: testimonials_5,
      content: "I've worked with many construction firms over the years, and BuildMaster stands out for their integrity, quality work, and commitment to deadlines. They've become my go-to contractor for all my investment properties."
    }
  ];

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Testimonials</h2>
        <p>What our clients say about our work and service</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="swiper init-swiper">
          <div className="swiper-wrapper">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="swiper-slide">
                <div className="testimonial-wrap">
                  <div className="testimonial-item">
                    <img src={testimonial.image} className="testimonial-img" alt={testimonial.name} />
                    <h3>{testimonial.name}</h3>
                    <h4>{testimonial.position}</h4>
                    <div className="stars">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <p>
                      <i className="bi bi-quote quote-icon-left"></i>
                      <span>{testimonial.content}</span>
                      <i className="bi bi-quote quote-icon-right"></i>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
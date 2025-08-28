import React, { useState } from 'react';

const GetStarted = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You would typically send this data to your backend
  };

  return (
    <section id="get-started" className="get-started section">
      <div className="container">
        <div className="row justify-content-between gy-4">
          <div className="col-lg-6 d-flex align-items-center" data-aos="zoom-out" data-aos-delay="100">
            <div className="content">
              <h3>Expert Construction Services Tailored to Your Needs</h3>
              <p>At BuildMaster Construction, we understand that every project is unique. Our team of experienced professionals works closely with clients to deliver customized solutions that meet specific requirements, timelines, and budgets.</p>
              <p>From initial consultation to project completion, we prioritize clear communication, quality craftsmanship, and attention to detail. Our comprehensive services include design-build, construction management, and general contracting for projects of all sizes.</p>
            </div>
          </div>

          <div className="col-lg-5" data-aos="zoom-out" data-aos-delay="200">
            <form onSubmit={handleSubmit} className="php-email-form">
              <h3>Get a Free Quote</h3>
              <p>Ready to start your construction project? Fill out the form below and our team will contact you within 24 hours to discuss your needs.</p>
              <div className="row gy-3">
                <div className="col-12">
                  <input 
                    type="text" 
                    name="name" 
                    className="form-control" 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="col-12">
                  <input 
                    type="email" 
                    className="form-control" 
                    name="email" 
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="col-12">
                  <input 
                    type="text" 
                    className="form-control" 
                    name="phone" 
                    placeholder="Phone Number" 
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="col-12">
                  <textarea 
                    className="form-control" 
                    name="message" 
                    rows="6" 
                    placeholder="Tell us about your project" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="col-12 text-center">
                  <div className="loading">Loading</div>
                  <div className="error-message"></div>
                  <div className="sent-message">Your quote request has been sent successfully. Thank you!</div>

                  <button type="submit">Get Your Free Quote</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
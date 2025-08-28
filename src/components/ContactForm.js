import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="php-email-form" data-aos="fade-up" data-aos-delay="400">
      <div className="row gy-4">
        <div className="col-md-6">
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

        <div className="col-md-6">
          <input 
            type="email" 
            className="form-control" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
        </div>

        <div className="col-md-6">
          <input 
            type="tel" 
            className="form-control" 
            name="phone" 
            placeholder="Your Phone" 
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <select 
            className="form-control" 
            name="projectType" 
            value={formData.projectType}
            onChange={handleChange}
            required
          >
            <option value="">Project Type</option>
            <option value="residential">Residential Construction</option>
            <option value="commercial">Commercial Construction</option>
            <option value="renovation">Renovation/Remodeling</option>
            <option value="design">Design Consultation</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="col-md-12">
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

        <div className="col-md-12 text-center">
          {isSubmitting && <div className="loading">Sending your message...</div>}
          
          {submitStatus === 'error' && (
            <div className="error-message">
              There was an error sending your message. Please try again.
            </div>
          )}
          
          {submitStatus === 'success' && (
            <div className="sent-message">
              Thank you! Your message has been sent. We'll contact you within 24 hours.
            </div>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Sending...
              </>
            ) : (
              'Send Message'
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
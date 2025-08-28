
import ContactForm from './ContactForm';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: "bi bi-geo-alt",
      title: "Address",
      content: "123 Construction Avenue, New York, NY 10001",
      delay: 200
    },
    {
      icon: "bi bi-telephone",
      title: "Call Us",
      content: "+1 (555) 123-4567",
      delay: 300
    },
    {
      icon: "bi bi-envelope",
      title: "Email Us",
      content: "info@buildmaster.com",
      delay: 400
    },
    {
      icon: "bi bi-clock",
      title: "Business Hours",
      content: "Mon - Fri: 8:00 AM - 6:00 PM",
      delay: 500
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div className="info-item d-flex flex-column justify-content-center align-items-center" data-aos="fade-up" data-aos-delay={info.delay}>
                <i className={info.icon}></i>
                <h3>{info.title}</h3>
                <p>{info.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row gy-4 mt-1">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304613!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1620830000000!5m2!1sen!2s" 
                width="100%" 
                height="400" 
                style={{border:0}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="BuildMaster Construction Location"
              ></iframe>
            </div>
          </div>

          <div className="col-lg-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
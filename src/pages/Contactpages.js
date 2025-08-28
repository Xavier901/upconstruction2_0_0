import React from 'react';
import ContactHeader from '../components/headers/ContactHeader';
import ContactSection from '../components/ContactSection';

const Contact = () => {
  return (
    <div className="contact-page">
      <ContactHeader />
      <main className="main">
        <ContactSection />
      </main>
    </div>
  );
};

export default Contact;
import React from 'react';
import ServicesHeader from '../components/headers/ServicesHeader';
import ServicesSection from '../components/ServicesSection';
import FeaturesCards from '../components/FeaturesCards';
import AltServices2 from '../components/AltServices2';
import Testimonials from '../components/Testimonials';

const Services = () => {
  return (
    <div className="services-page">
      <ServicesHeader />
      <main className="main">
        <ServicesSection />
        <FeaturesCards />
        <AltServices2 />
        <Testimonials />
      </main>
    </div>
  );
};

export default Services;
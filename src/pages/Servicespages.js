import React from 'react';
import ServicesHeader from '../components/headers/ServicesHeader';
import Services from '../components/Services';
import FeaturesCards from '../components/FeaturesCards';
import AltServices2 from '../components/AltServices2';
import Testimonials from '../components/Testimonials';

const ServicesPage = () => {
  return (
    <div className="services-page">
      <ServicesHeader />
      <main className="main">
        <Services/>
        <FeaturesCards />
        <AltServices2 />
        <Testimonials />
      </main>
    </div>
  );
};

export default ServicesPage;
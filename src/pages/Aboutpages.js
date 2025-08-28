import React from 'react';
import AboutHeader from '../components/headers/AboutHeader';
import AboutSection from '../components/AboutSection';
import StatsCounter from '../components/StatsCounter';
import AltServices from '../components/AltServices';
import AltServices2 from '../components/AltServices2';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';

const About = () => {
  return (
    <div className="about-page">
      <AboutHeader />
      <main className="main">
        <AboutSection />
        <StatsCounter />
        <AltServices />
        <AltServices2 />
        <Team />
        <Testimonials />
      </main>
    </div>
  );
};

export default About;
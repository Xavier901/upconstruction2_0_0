// src/components/Home.js
import 'bootstrap-icons/font/bootstrap-icons.css';

import React from 'react';
import Hero from '../components/Hero';
import GetStarted from '../components/GetStarted';
import Constructions from '../components/Constructions';
import Services from '../components/Services';
import AltServices from '../components/AltServices';
import Features from '../components/Features';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import RecentBlogPosts from '../components/RecentBlogPosts';


const Homepages = () => {
  return (
    <>
      <Hero />
      <main className="main" >
        <GetStarted />
        <Constructions />
        <Services />
        <AltServices />
        <Features />
        <Projects />
        <Testimonials />
        <RecentBlogPosts />
      </main>
    </>
  );
};

export default Homepages;
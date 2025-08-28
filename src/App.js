

// src/App.js
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from './components/headers/Header';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import Homepages from './pages/Homepages.js';
import ServicesPage from './pages/Servicespages';
import Projects from './pages/Projectspages.js';
import About from './pages/Aboutpages.js';
import Blog from './pages/Blogpages.js';
import Contact from './pages/Contactpages.js';
import ServiceDetails from './pages/CreateServiceDetails.js';

import ProjectDetails from './pages/ProjectDetails.js';
import BlogDetails from './pages/BlogDetailspage.js';



function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }, []);

  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          
          <Route path="/" element={<Homepages />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/services/:id" element={<ServiceDetails />} />
          <Route path="/project-details/:id" element={<ProjectDetails />} />
          <Route path="/blog-details/:id" element={<BlogDetails />} />

        </Routes>
        <Footer />
        <ScrollTop />
      </div>
    </Router>
  );
}

export default App;

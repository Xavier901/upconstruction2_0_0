import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

//images
import remodeling_1 from '../assets/img/projects/remodeling-1.jpg'
import remodeling_2 from '../assets/img/projects/remodeling-2.jpg'
import remodeling_3 from '../assets/img/projects/remodeling-3.jpg'
import design_1 from '../assets/img/projects/design-1.jpg'
import design_2 from '../assets/img/projects/design-2.jpg'
import design_3 from '../assets/img/projects/design-3.jpg'
import construction_1 from '../assets/img/projects/construction-1.jpg'
import construction_2 from '../assets/img/projects/construction-2.jpg'
import construction_3 from '../assets/img/projects/construction-3.jpg'
import repairs_1 from '../assets/img/projects/repairs-1.jpg'
import repairs_2 from '../assets/img/projects/repairs-2.jpg'
import repairs_3 from '../assets/img/projects/repairs-3.jpg'
// import remodeling_12 from '../assets/img/projects/remodeling-12.jpg'


const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('*');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // This would typically come from an API
    const projectsData = [
      { id: 1, category: 'remodeling', title: 'Office Renovation', description: 'Modern office space transformation', image:remodeling_1  },
      { id: 2, category: 'construction', title: 'Residential Complex', description: '50-unit luxury apartment building', image: remodeling_2 },
      { id: 3, category: 'repairs', title: 'Historical Restoration', description: 'Restoration of heritage building', image: remodeling_3 },
      { id: 4, category: 'design', title: 'Commercial Interior', description: 'Modern retail space design', image: design_1},
      { id: 5, category: 'remodeling', title: 'Kitchen Remodel', description: 'High-end kitchen renovation', image: design_2},
      { id: 6, category: 'construction', title: 'Medical Facility', description: 'New healthcare center construction', image: design_3 },
      { id: 7, category: 'repairs', title: 'Foundation Repair', description: 'Structural foundation restoration', image: construction_1 },
      { id: 8, category: 'design', title: 'Office Design', description: 'Corporate office space planning', image: construction_2 },
      { id: 9, category: 'remodeling', title: 'Bathroom Remodel', description: 'Luxury bathroom transformation', image: construction_3 },
      { id: 10, category: 'construction', title: 'Educational Facility', description: 'School building construction', image: repairs_1  },
      { id: 11, category: 'repairs', title: 'Roof Replacement', description: 'Commercial roof repair project', image: repairs_2 },
      { id: 12, category: 'design', title: 'Retail Space', description: 'Boutique store design', image: repairs_3 }
    ];

    setProjects(projectsData);
  }, []);

  const filteredProjects = activeFilter === '*' 
    ? projects 
    : projects.filter(project => project.category === activeFilter.replace('filter-', ''));

  return (
    <section id="projects" className="projects section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Projects</h2>
        <p>Explore our portfolio of successful construction projects</p>
      </div>

      <div className="container">
        <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
          <ul className="portfolio-filters isotope-filters" data-aos="fade-up" data-aos-delay="100">
            <li 
              data-filter="*" 
              className={activeFilter === '*' ? 'filter-active' : ''}
              onClick={() => setActiveFilter('*')}
            >
              All
            </li>
            <li 
              data-filter=".filter-remodeling" 
              className={activeFilter === 'filter-remodeling' ? 'filter-active' : ''}
              onClick={() => setActiveFilter('filter-remodeling')}
            >
              Remodeling
            </li>
            <li 
              data-filter=".filter-construction" 
              className={activeFilter === 'filter-construction' ? 'filter-active' : ''}
              onClick={() => setActiveFilter('filter-construction')}
            >
              Construction
            </li>
            <li 
              data-filter=".filter-repairs" 
              className={activeFilter === 'filter-repairs' ? 'filter-active' : ''}
              onClick={() => setActiveFilter('filter-repairs')}
            >
              Repairs
            </li>
            <li 
              data-filter=".filter-design" 
              className={activeFilter === 'filter-design' ? 'filter-active' : ''}
              onClick={() => setActiveFilter('filter-design')}
            >
              Design
            </li>
          </ul>

          <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="200">
            {filteredProjects.map(project => (
              <div 
                key={project.id} 
                className={`col-lg-4 col-md-6 portfolio-item isotope-item filter-${project.category}`}
              >
                <div className="portfolio-content h-100">
                  <img src={project.image} className="img-fluid" alt={project.title} />
                  <div className="portfolio-info">
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <a 
                      href={project.image} 
                      title={project.title} 
                      data-gallery="portfolio-gallery" 
                      className="glightbox preview-link"
                    >
                      <i className="bi bi-zoom-in"></i>
                    </a>
                    <Link to="/project-details" title="More Details" className="details-link">
                      <i className="bi bi-link-45deg"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
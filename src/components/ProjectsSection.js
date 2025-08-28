import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useIsotope from '../hooks/useIsotope';
import useGLightbox from '../hooks/useGLightbox';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('*');
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Use custom hooks
  useIsotope([activeFilter, projects]);
  useGLightbox();

  useEffect(() => {
    // Load projects data
    const projectsData = [
  {
    id: 1,
    category: 'remodeling',
    title: 'Office Complex Renovation',
    description: 'Complete modernization of a 12-story commercial building',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Downtown Business District',
    year: '2023',
    size: '85,000 sq ft'
  },
  {
    id: 2,
    category: 'construction',
    title: 'Luxury Residential Towers',
    description: 'Construction of twin 25-story luxury apartment buildings',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Waterfront Development',
    year: '2022',
    size: '300,000 sq ft'
  },
  {
    id: 3,
    category: 'repairs',
    title: 'Historical Building Restoration',
    description: 'Restoration of a century-old heritage building',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Historic District',
    year: '2023',
    size: '45,000 sq ft'
  },
  {
    id: 4,
    category: 'design',
    title: 'Modern Retail Center',
    description: 'Architectural design for a contemporary shopping complex',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Suburban Commercial Zone',
    year: '2022',
    size: '120,000 sq ft'
  },
  {
    id: 5,
    category: 'remodeling',
    title: 'Hospital Renovation',
    description: 'Modernization of medical facilities and patient rooms',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Medical District',
    year: '2023',
    size: '150,000 sq ft'
  },
  {
    id: 6,
    category: 'construction',
    title: 'Educational Campus',
    description: 'New university campus with multiple academic buildings',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'University Expansion Area',
    year: '2021',
    size: '500,000 sq ft'
  },
  {
    id: 7,
    category: 'repairs',
    title: 'Bridge Structural Repair',
    description: 'Structural reinforcement and repair of major highway bridge',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'State Highway System',
    year: '2022',
    size: '1.2 miles'
  },
  {
    id: 8,
    category: 'design',
    title: 'Corporate Headquarters',
    description: 'Sustainable design for tech company headquarters',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Tech Park',
    year: '2023',
    size: '200,000 sq ft'
  },
  {
    id: 9,
    category: 'remodeling',
    title: 'Hotel Transformation',
    description: 'Complete interior redesign and facility upgrade',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Tourist District',
    year: '2022',
    size: '180,000 sq ft'
  },
  {
    id: 10,
    category: 'construction',
    title: 'Industrial Complex',
    description: 'Manufacturing facility with warehouse spaces',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Industrial Park',
    year: '2021',
    size: '400,000 sq ft'
  },
  {
    id: 11,
    category: 'repairs',
    title: 'Seawall Reconstruction',
    description: 'Coastal protection infrastructure repair and upgrade',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Coastal Community',
    year: '2023',
    size: '2.5 miles'
  },
  {
    id: 12,
    category: 'design',
    title: 'Mixed-Use Development',
    description: 'Integrated residential and commercial space design',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    location: 'Urban Center',
    year: '2022',
    size: '350,000 sq ft'
  }
];

    // Simulate loading delay
    setTimeout(() => {
      setProjects(projectsData);
      setIsLoading(false);
    }, 500);
  }, []);

  const filteredProjects = activeFilter === '*' 
    ? projects 
    : projects.filter(project => project.category === activeFilter.replace('filter-', ''));

  const handleFilterClick = (filter) => {
    setIsLoading(true);
    setActiveFilter(filter);
    
    // Simulate filter change delay
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  if (isLoading && projects.length === 0) {
    return (
      <section id="projects" className="projects section">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="isotope-layout" data-default-filter="*" data-layout="masonry" data-sort="original-order">
          <ul className="portfolio-filters isotope-filters" data-aos="fade-up" data-aos-delay="100">
            <li 
              data-filter="*" 
              className={activeFilter === '*' ? 'filter-active' : ''}
              onClick={() => handleFilterClick('*')}
            >
              All Projects
            </li>
            <li 
              data-filter=".filter-remodeling" 
              className={activeFilter === 'filter-remodeling' ? 'filter-active' : ''}
              onClick={() => handleFilterClick('filter-remodeling')}
            >
              Remodeling
            </li>
            <li 
              data-filter=".filter-construction" 
              className={activeFilter === 'filter-construction' ? 'filter-active' : ''}
              onClick={() => handleFilterClick('filter-construction')}
            >
              Construction
            </li>
            <li 
              data-filter=".filter-repairs" 
              className={activeFilter === 'filter-repairs' ? 'filter-active' : ''}
              onClick={() => handleFilterClick('filter-repairs')}
            >
              Repairs
            </li>
            <li 
              data-filter=".filter-design" 
              className={activeFilter === 'filter-design' ? 'filter-active' : ''}
              onClick={() => handleFilterClick('filter-design')}
            >
              Design
            </li>
          </ul>

          {isLoading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Filtering...</span>
              </div>
            </div>
          ) : (
            <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="200">
              {filteredProjects.length > 0 ? (
                filteredProjects.map(project => (
                  <div 
                    key={project.id} 
                    className={`col-lg-4 col-md-6 portfolio-item isotope-item filter-${project.category}`}
                  >
                    <div className="portfolio-content h-100">
                      <img src={project.image} className="img-fluid" alt={project.title} />
                      <div className="portfolio-info">
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                        <div className="project-meta">
                          <span><i className="bi bi-geo-alt"></i> {project.location}</span>
                          <span><i className="bi bi-calendar"></i> {project.year}</span>
                          <span><i className="bi bi-rulers"></i> {project.size}</span>
                        </div>
                        <a 
                          href={project.image} 
                          title={project.title} 
                          data-gallery="portfolio-gallery" 
                          className="glightbox preview-link"
                        >
                          <i className="bi bi-zoom-in"></i>
                        </a>
                        <Link to={`/project-details/${project.id}`} title="More Details" className="details-link">
                          <i className="bi bi-link-45deg"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  <h4>No projects found in this category</h4>
                  <p>Please try selecting a different filter.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
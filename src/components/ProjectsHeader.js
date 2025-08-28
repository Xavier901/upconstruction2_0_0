import React from 'react';
import { Link } from 'react-router-dom';

const ProjectsHeader = () => {
  const backgroundImages = [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
    "https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
    "https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80"
  ];

  const randomImage = backgroundImages[Math.floor(Math.random() * backgroundImages.length)];

  return (
    <div className="page-title dark-background" style={{backgroundImage: `url(${randomImage})`}}>
      <div className="container position-relative">
        <h1>Our Projects</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="current">Projects</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ProjectsHeader;
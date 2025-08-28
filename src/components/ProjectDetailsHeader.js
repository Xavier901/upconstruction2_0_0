import React from 'react';
import { Link } from 'react-router-dom';

const ProjectDetailsHeader = ({ projectId }) => {
  const getProjectTitle = (id) => {
    const projects = {
      1: "Office Complex Renovation",
      2: "Luxury Residential Towers",
      3: "Historical Building Restoration",
      4: "Modern Retail Center",
      5: "Hospital Renovation",
      6: "Educational Campus",
      7: "Bridge Structural Repair",
      8: "Corporate Headquarters",
      9: "Hotel Transformation",
      10: "Industrial Complex",
      11: "Seawall Reconstruction",
      12: "Mixed-Use Development"
    };
    return projects[id] || "Construction Project";
  };

  return (
    <div className="page-title dark-background" style={{backgroundImage: "url(https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80)"}}>
      <div className="container position-relative">
        <h1>{getProjectTitle(projectId)}</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li className="current">{getProjectTitle(projectId)}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default ProjectDetailsHeader;
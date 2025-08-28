import React from 'react';
import ProjectsHeader from '../components/headers/ProjectsHeader';
import ProjectsSection from '../components/ProjectsSection';

const Projects = () => {
  return (
    <div className="projects-page">
      <ProjectsHeader />
      <main className="main">
        <ProjectsSection />
      </main>
    </div>
  );
};

export default Projects;
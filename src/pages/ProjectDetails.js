import React from 'react';
import { useParams } from 'react-router-dom';
import ProjectDetailsHeader from '../components/ProjectDetailsHeader';
import ProjectDetailsContent from '../components/ProjectDetailsContent';


const ProjectDetails = () => {
  const { id } = useParams();
  
  return (
    <div className="project-details-page">
      <ProjectDetailsHeader projectId={id} />
      <main className="main">
        <ProjectDetailsContent projectId={id} />
      </main>
    </div>
  );
};

export default ProjectDetails;
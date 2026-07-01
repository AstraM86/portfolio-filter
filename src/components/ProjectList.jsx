import React from 'react';

function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div key={index} className="project-card">
          <img src={project.img} alt={`Project ${index}`} />
        </div>
      ))}
    </div>
  );
}

export default ProjectList;

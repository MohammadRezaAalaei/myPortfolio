import React from 'react';
import { FaYoutube, FaLinkedin, FaResearchgate } from 'react-icons/fa';

const ExtraExplanation = ({ project, position }) => {
  return (
    <div
      className="floating-explanation absolute bg-white shadow-lg p-4 rounded"
      style={{
        top: position.top,
        left: position.left,
        transform: 'translate(-50%, 0)',
        zIndex: 10
      }}
    >
      <p>{project.details.explanation}</p>
      <div className="links mt-2 flex space-x-2">
        {project.details.links.youtube && (
          <a href={project.details.links.youtube} target="_blank" rel="noopener noreferrer">
            <FaYoutube />
          </a>
        )}
        {project.details.links.linkedin && (
          <a href={project.details.links.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        )}
        {project.details.links.researchgate && (
          <a href={project.details.links.researchgate} target="_blank" rel="noopener noreferrer">
            <FaResearchgate />
          </a>
        )}
      </div>
    </div>
  );
};

export default ExtraExplanation;

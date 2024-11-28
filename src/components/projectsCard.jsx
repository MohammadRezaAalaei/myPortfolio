import React, { useEffect, useState } from 'react';
import { FaYoutube, FaLinkedin, FaResearchgate } from 'react-icons/fa';

const ProjectCard = ({ title, year, description, details, projectsState, setProjectsState, index, section }) => {
  const [hovered, setHovered] = useState(false);
  const projectsLength = projectsState.length
  const clickProject = () => {
    const updatedProjects = Array(projectsLength).fill(false);
    updatedProjects[index] = true
    setProjectsState(updatedProjects);
  }
  useEffect(() => {
    if (section !== 2) {
      setHovered(false)
    }
  }, [section])
  return (
    <div
      className={`project-card p-2 md:p-4 m-1 bg-slate-950 hover:bg-slate-700 text-white bg-opacity-50 hover:bg-opacity-50 hover:cursor-pointer rounded shadow-md hover:shadow-lg transition-all duration-300 w-32 md:w-32 xl:w-auto ${window.innerWidth<window.innerHeight?"md:w-60":""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={clickProject}
    >
      <h3 className={`text-sm md:text-xs xl:text-xl font-bold ${window.innerWidth<window.innerHeight?"md:text-xl":""}`}>{title}</h3>
      <p className="text-xs md:text-sm xl:text-xl text-gray-500">{year}</p>
      <p className="text-xs md:text-sm xl:text-xl hidden md:block">{description}</p>

      {hovered && (
        <div className="additional-info p-2 mt-2 border-t border-gray-300 max-w-60">
          <p className= {`text-xs md:text-xs xl:text-xl  ${window.innerWidth<window.innerHeight?"md:text-xl":""}`}>{details.explanation}</p>
          {details.demo &&<a className= {`text-xs md:text-xs xl:text-xl text-blue-500 text-decoration-line: underline ${window.innerWidth<window.innerHeight?"md:text-xl":""}`} href={details.demo}> <p>Demo</p></a>}
          <div className="links mt-2 flex space-x-2 xl:text-4xl">
            {details.links.youtube && <a href={details.links.youtube} target="_blank" rel="noopener noreferrer"><FaYoutube /></a>}
            {details.links.linkedin && <a href={details.links.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>}
            {details.links.researchgate && <a href={details.links.researchgate} target="_blank" rel="noopener noreferrer"><FaResearchgate /></a>}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;

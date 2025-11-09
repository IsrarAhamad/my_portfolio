import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      className="py-16 px-4 md:px-6 lg:px-24 font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">PROJECTS</h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto mt-3"></div>
        <p className="text-gray-400 mt-3 text-sm sm:text-base font-medium">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-xl shadow-xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="p-3">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-36 sm:h-40 md:h-44 object-cover rounded-lg"
              />
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="text-xl sm:text-xl font-bold text-white mb-1">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-3 text-xs sm:text-sm line-clamp-3">
                {project.description}
              </p>
              <div className="mb-3 flex flex-wrap gap-1 sm:gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-[9px] sm:text-[10px] font-semibold text-purple-500 rounded-full px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-2">
    <div className="bg-gray-900 rounded-lg shadow-lg w-[90%] max-w-2xl overflow-hidden relative">
      {/* Close Button */}
      <div className="flex justify-end p-2">
        <button
          onClick={handleCloseModal}
          className="text-white text-xl font-bold hover:text-purple-500"
        >
          &times;
        </button>
      </div>

      <div className="flex flex-col">
        {/* Project Image */}
        <div className="w-full flex justify-center bg-gray-900 px-2">
          <img
            src={selectedProject.image}
            alt={selectedProject.title}
            className="w-full sm:w-[95%] h-40 sm:h-48 object-contain rounded-lg shadow-md"
          />
        </div>

        {/* Project Info */}
        <div className="p-3 sm:p-4">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
            {selectedProject.title}
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm mb-3 line-clamp-4">
            {selectedProject.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
            {selectedProject.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-[#251f38] text-[8px] sm:text-[9px] font-semibold text-purple-500 rounded-full px-2 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-2 sm:gap-3">
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-md sm:rounded-lg font-semibold text-center"
            >
              View Code
            </a>
            <a
              href={selectedProject.webapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white text-xs sm:text-sm px-2 sm:px-4 py-1 rounded-md sm:rounded-lg font-semibold text-center"
            >
              View Live
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

    </section>
  );
};

export default Work;

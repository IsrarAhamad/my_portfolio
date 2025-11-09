// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
  id="skills"
  className="py-16 px-4 md:px-6 lg:px-[12vw] font-sans bg-skills-gradient clip-path-custom"
>
  {/* Section Title */}
  <div className="text-center mb-6">
    <h2 className="text-2xl sm:text-3xl font-bold text-white">SKILLS</h2>
    <div className="w-20 h-1 bg-[#8245ec] mx-auto mt-2"></div>
    <p className="text-gray-400 mt-3 text-base sm:text-lg font-medium">
      A collection of my technical skills and expertise honed through various projects and experiences
    </p>
  </div>

  {/* Skill Categories */}
  <div className="flex flex-wrap gap-3 md:gap-4 py-5 justify-between">
    {SkillsInfo.map((category) => (
      <div
        key={category.title}
        className="bg-gray-900 backdrop-blur-md px-4 sm:px-6 py-4 sm:py-5 mb-8 w-full sm:w-[46%] rounded-xl border border-white 
        shadow-[0_0_15px_1px_rgba(130,69,236,0.3)]"
      >
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-400 mb-3 text-center">
          {category.title}
        </h3>

        {/* Skill Items */}
        <Tilt
          key={category.title}
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          perspective={1000}
          scale={1.03}
          transitionSpeed={1000}
          gyroscope={true}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-center space-x-1 bg-transparent border-2 border-gray-700 rounded-2xl py-1 px-2 text-center"
              >
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
                <span className="text-[10px] sm:text-xs text-gray-300">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </Tilt>
      </div>
    ))}
  </div>
</section>

);

export default Skills;

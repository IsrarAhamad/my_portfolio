import React from "react";
import { education } from "../../constants"; // Import the education data

const Education = () => {
  return (
    <section
  id="education"
  className="py-16 px-4 md:px-6 lg:px-24 font-sans bg-skills-gradient clip-path-custom-3"
>
  {/* Section Title */}
  <div className="text-center mb-12">
    <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>
    <div className="w-24 h-1 bg-purple-500 mx-auto mt-3"></div>
    <p className="text-gray-400 mt-3 text-base sm:text-lg font-medium">
      My education has been a journey of learning and development. Here are the details of my academic background
    </p>
  </div>

  {/* Education Timeline */}
  <div className="relative">
    {/* Vertical line */}
    <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

    {/* Education Entries */}
    {education.map((edu, index) => (
      <div
        key={edu.id}
        className={`flex flex-col sm:flex-row items-center mb-12 ${
          index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
        }`}
      >
        {/* Timeline Circle */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center z-10">
          <img
            src={edu.img}
            alt={edu.school}
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Content Section */}
        <div
          className={`w-full sm:max-w-sm p-3 sm:p-5 rounded-xl shadow-xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_15px_1px_rgba(130,69,236,0.3)] ${
            index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
          } sm:ml-32 sm:mr-32 ml-4 transform transition-transform duration-300 hover:scale-105`}
        >
          {/* Flex container for image and text */}
          <div className="flex items-center space-x-4">
            {/* School Logo/Image */}
            <div className="w-16 h-12 bg-white rounded-md overflow-hidden">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Degree, School Name, and Date */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  {edu.degree}
                </h3>
                <h4 className="text-sm sm:text-xs text-gray-300">
                  {edu.school}
                </h4>
              </div>
              <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
            </div>
          </div>

          <p className="mt-3 text-gray-400 text-sm font-bold">Grade: {edu.grade}</p>
          <p className="mt-2 text-gray-400 text-sm">{edu.desc}</p>
        </div>
      </div>
    ))}
  </div>
</section>

  );
};

export default Education;

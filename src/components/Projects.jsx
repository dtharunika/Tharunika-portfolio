import React from 'react';

const Projects = () => {
  return (
    <div id="projects">
      <h1 className="text-3xl font-bold text-center text-white mt-10">My Projects</h1><br />
      <div className="flex justify-center gap-10 border border-blue-600 rounded-lg p-4 shadow-lg bg-white">
        <div className="text-center">
          <img src="/project1.jpg" alt="my img" className="w-40 h-40 rounded shadow-lg mx-auto my-2 justify-center mt-10" />
          <p className="mt-4 font-bold">Project One - Designed responsive register page using HTML and CSS</p>
        </div>
        <div className="text-center">
          <img src="/project2.jpg" alt="my img" className="w-40 h-40 rounded shadow-lg mx-auto my-2 justify-center mt-10" />
          <p className="mt-4 font-bold">Project Two - Designed responsive portfolio page using HTML and CSS</p>
        </div>
        <div className="text-center">
          <img src="/project3.jpg" alt="my img" className="w-40 h-40 rounded shadow-lg mx-auto my-2 justify-center mt-10" />
          <p className="mt-4 font-bold">Project Three - Designed responsive Cake shop using HTML and CSS</p>
        </div>
      </div>
    </div>
  );
};

export default Projects;

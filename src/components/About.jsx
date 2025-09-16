import React from 'react';

const About = () => {
  return (
    <div id="about">
      <h1 className="text-3xl font-bold text-center text-white mt-10">About Me</h1>
      <h3 className="mt-5 font-bold text-center text-black">I am a web developer with a passion for creating, interactive and responsive web application.<br />I have experience with HTML, CSS, and<br /> modern Javascript frameworks.</h3>
      <div className="flex justify-center gap-4 mt-5">
        <button className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-700">HTML</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">CSS</button>
        <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700">Tailwind</button>
      </div>
    </div>
  );
};

export default About;

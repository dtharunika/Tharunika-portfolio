import React from 'react';

const Intro = () => {
  return (
    <div className="bg-gradient-to-r from-purple-400 to-green-500 p-4 rounded">
      <img src="/myimage.png.jpg" alt="myimage" className="w-40 h-40 rounded-full shadow-lg mx-auto my-2 justify-center mt-10" />
      <h1 className="text-3xl font-bold text-center text-white">Hi, I'm D.Tharunika</h1>
      <h3 className="mt-5 font-bold text-center text-black">I'm a web developer with a passion for creating interactive and responsive web application.</h3>
      <div className="flex justify-center gap-4 mt-5">
        <button className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-700">Hire Me</button>
        <button className="bg-gray-500 text-black px-4 py-2 rounded hover:bg-white">Resume</button>
      </div>
    </div>
  );
};

export default Intro;

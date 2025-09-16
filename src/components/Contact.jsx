import React from 'react';

const Contact = () => {
  return (
    <div id="contact" className="bg-gradient-to-r from-green-400 to-violet-500 p-4 rounded">
      <h1 className="text-3xl font-bold text-center text-white mt-20">Contact Me</h1>
      <input type="text" placeholder="Name" className="border p-2 w-full mb-2 rounded" />
      <input type="email" placeholder="Email" className="border p-2 w-full mb-2 rounded" />
      <textarea placeholder="Subject" className="border p-2 w-full mb-2 rounded"></textarea>
      <button className="bg-blue-500 text-white p-2 w-full rounded">Send</button>
      <div className="flex justify-center gap-4 mt-5">
        <a href="#" className="text-gray-700 text-2xl">
          <i className="fa-brands fa-github"></i>
        </a>
        <a href="#" className="text-blue-600 text-2xl">
          <i className="fa-brands fa-linkedin"></i>
        </a>
      </div>
    </div>
  );
};

export default Contact;

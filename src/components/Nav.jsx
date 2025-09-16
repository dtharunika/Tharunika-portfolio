import React from 'react';

const Nav = () => {
  return (
    <nav className="sticky top-0 bg-white shadow-md z-50 text-center flex justify-end gap-10 p-4">
      <a href="#about" className="hover:text-red-500">About</a>
      <a href="#projects" className="hover:text-red-500">Projects</a>
      <a href="#contact" className="hover:text-red-500">Contact</a>
    </nav>
  );
};

export default Nav;

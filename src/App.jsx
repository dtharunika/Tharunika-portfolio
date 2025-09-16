import React from 'react';
import Nav from './components/Nav';
import Intro from './components/Intro';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div>
      <Nav />
      <Intro />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;

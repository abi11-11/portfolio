import React from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <header className="app-header">
        <div className="container nav-container">
          <div className="logo">Abishek V.</div>
          <nav className="nav-links">
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;

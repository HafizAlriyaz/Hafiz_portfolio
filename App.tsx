
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Competencies from './components/Competencies';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Competencies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

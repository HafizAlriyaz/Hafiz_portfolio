
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-white text-center px-4">
      <div className="flex flex-col items-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-black text-charcoal-gray tracking-tight">
            HAFIZ AHAMED R
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-charcoal-gray/80 font-light tracking-wider">
            Associate BIM Engineer | Mechanical Engineering
          </p>
          <div className="mt-6 h-1.5 w-32 bg-mint-green mx-auto rounded"></div>
        </div>
        <a href="#about" className="absolute bottom-10 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-charcoal-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;

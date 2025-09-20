
import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="max-w-3xl mx-auto text-center text-lg md:text-xl text-charcoal-gray/90 leading-relaxed">
        <p>
          A results-driven District Heating Pipeline Designer and Associate BIM Engineer with over a year of hands-on experience at COWI India. I specialize in pipeline and piping design, bringing a meticulous and innovative approach to every project. My background in Mechanical Engineering provides a strong foundation for tackling complex challenges and delivering high-quality, efficient solutions. I am passionate about leveraging technology to optimize design processes and contribute to impactful infrastructure projects.
        </p>
      </div>
    </Section>
  );
};

export default About;

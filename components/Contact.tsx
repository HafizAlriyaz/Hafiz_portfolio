
import React from 'react';
import Section from './Section';
import { MailIcon, LinkedInIcon } from './icons/SocialIcons';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-lg text-charcoal-gray/80 mb-8">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision. Feel free to reach out.
        </p>
        <div className="flex justify-center items-center space-x-8">
            <a href="mailto:hafiz.ahamed.r@example.com" className="group flex flex-col items-center text-charcoal-gray hover:text-mint-green transition-colors duration-300">
                <MailIcon className="w-10 h-10" />
                <span className="mt-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">Email</span>
            </a>
            <a href="https://www.linkedin.com/in/hafizahamedr" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center text-charcoal-gray hover:text-mint-green transition-colors duration-300">
                <LinkedInIcon className="w-10 h-10" />
                <span className="mt-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">LinkedIn</span>
            </a>
        </div>
        <a href="mailto:hafiz.ahamed.r@example.com" className="mt-12 inline-block bg-charcoal-gray text-white font-bold py-3 px-8 rounded-full hover:bg-charcoal-gray/90 transition-colors duration-300 shadow-lg hover:shadow-mint-green/30">
          Say Hello
        </a>
      </div>
    </Section>
  );
};

export default Contact;

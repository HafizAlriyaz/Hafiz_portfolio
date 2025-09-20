
import React from 'react';
import Section from './Section';

const projectsData = [
  {
    title: 'Etapeopdeling Slagelse',
    imageUrl: 'https://picsum.photos/seed/slagelse/600/400',
    description: 'Detailed pipeline design and implementation for the Slagelse district heating network.'
  },
  {
    title: 'Vestforbrænding',
    imageUrl: 'https://picsum.photos/seed/vestfor/600/400',
    description: 'Advanced BIM modeling and coordination for the Vestforbrænding energy plant expansion.'
  },
  {
    title: 'Asnæs',
    imageUrl: 'https://picsum.photos/seed/asnaes/600/400',
    description: 'Engineering and design for the Asnæs power station pipeline infrastructure upgrade.'
  },
];

const ProjectCard: React.FC<{ title: string; imageUrl: string; description: string }> = ({ title, imageUrl, description }) => {
    return (
        <div className="group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 bg-white">
            <div className="overflow-hidden">
                 <img src={imageUrl} alt={title} className="w-full h-56 object-cover transition-transform duration-300 ease-in-out group-hover:scale-110" />
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-charcoal-gray">{title}</h3>
                <p className="mt-2 text-charcoal-gray/80">{description}</p>
            </div>
             <div className="h-1 bg-mint-green w-0 group-hover:w-full transition-all duration-300"></div>
        </div>
    );
}

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Key Projects" className="bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;

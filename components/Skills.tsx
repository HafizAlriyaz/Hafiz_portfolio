
import React from 'react';
import Section from './Section';
import { AutoCADIcon, Civil3DIcon, AutoPlant3DIcon, NavisworksIcon, CreoIcon } from './icons/TechIcons';

const skillsData = [
  { name: 'AutoCAD', icon: <AutoCADIcon /> },
  { name: 'Civil 3D', icon: <Civil3DIcon /> },
  { name: 'Auto Plant 3D', icon: <AutoPlant3DIcon /> },
  { name: 'Navisworks', icon: <NavisworksIcon /> },
  { name: 'CREO', icon: <CreoIcon /> },
];

const SkillCard: React.FC<{ name: string; icon: React.ReactNode }> = ({ name, icon }) => (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="w-16 h-16 text-mint-green">
            {icon}
        </div>
        <p className="mt-4 font-semibold text-charcoal-gray text-lg">{name}</p>
    </div>
);


const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
        {skillsData.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </Section>
  );
};

export default Skills;

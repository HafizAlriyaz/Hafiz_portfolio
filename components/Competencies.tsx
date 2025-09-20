
import React from 'react';
import Section from './Section';

const competencies = [
  { name: 'Budget & Cost Optimization', icon: '💰' },
  { name: 'Problem Solving', icon: '🧩' },
  { name: 'Time Management', icon: '⏱️' },
  { name: 'Designing & Drawings', icon: '📐' },
];

const CompetencyCard: React.FC<{ name: string; icon: string }> = ({ name, icon }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200 text-center transition-all duration-300 hover:border-mint-green hover:shadow-lg">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-semibold text-charcoal-gray">{name}</h3>
    </div>
);

const Competencies: React.FC = () => {
  return (
    <Section id="competencies" title="Core Competencies" className="bg-gray-50">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {competencies.map((comp) => (
          <CompetencyCard key={comp.name} {...comp} />
        ))}
      </div>
    </Section>
  );
};

export default Competencies;

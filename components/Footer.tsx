
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-charcoal-gray text-white/70 py-6">
      <div className="container mx-auto text-center text-sm">
        <p>&copy; {currentYear} Hafiz Ahamed R. All Rights Reserved.</p>
        <p className="mt-2">Designed with a professional & minimalist aesthetic.</p>
      </div>
    </footer>
  );
};

export default Footer;

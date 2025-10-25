
import React from 'react';

// A simple SVG logo component for Zanvexis
const ZanvexisLogo: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Header component for the application
const Header: React.FC = () => {
  return (
    <header className="bg-zanvexis-primary shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center">
        <ZanvexisLogo />
        <span className="ml-3 text-xl font-bold text-zanvexis-light">
          Zanvexis
        </span>
      </div>
    </header>
  );
};

export default Header;

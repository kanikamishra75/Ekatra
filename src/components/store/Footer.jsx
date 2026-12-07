import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const Footer = () => {
  const { currentBrand } = useTheme();
  return (
    <footer className="bg-white border-t mt-20 py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold" style={{ color: currentBrand.primary }}>{currentBrand.logoText}</h2>
        <p className="text-gray-500 mt-2 text-sm">© 2026 {currentBrand.name} Simulation. Built for Portfolio Demo.</p>
      </div>
    </footer>
  );
};

export default Footer;
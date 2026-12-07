import React, { createContext, useContext, useState, useEffect } from 'react';
import { BRANDS } from '../config/brands';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentBrand] = useState(BRANDS.STYLISHH); // Renamed brand
  const [isLoggedIn, setIsLoggedIn] = useState(false); // New state for login status

  useEffect(() => {
    // Update CSS Variables dynamically in the DOM
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', currentBrand.primary);
    root.style.setProperty('--brand-secondary', currentBrand.secondary);
    root.style.setProperty('--brand-font', currentBrand.font);
  }, [currentBrand]);

  return (
    <ThemeContext.Provider value={{ currentBrand, isLoggedIn, setIsLoggedIn }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
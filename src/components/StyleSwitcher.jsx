import React, { useState, useEffect } from 'react';

const StyleSwitcher = ({ themeMode, setThemeMode, skinColor, setSkinColor }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Close the style switcher on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  const colorThemes = [
    { id: 'color-1', hex: '#ec1839', className: 'color-1' },
    { id: 'color-2', hex: '#fa5b0f', className: 'color-2' },
    { id: 'color-3', hex: '#37b182', className: 'color-3' },
    { id: 'color-4', hex: '#1854b4', className: 'color-4' },
    { id: 'color-5', hex: '#f021b2', className: 'color-5' }
  ];

  const toggleThemeMode = () => {
    setThemeMode(themeMode === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`style-switcher ${isOpen ? 'open' : ''}`}>
      {/* Switcher Toggler Button */}
      <div 
        className="style-switcher-toggler s-icon" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="fas fa-cog fa-spin"></i>
      </div>
      
      {/* Day / Night Mode Button */}
      <div className="day-night s-icon" onClick={toggleThemeMode}>
        <i className={`fas ${themeMode === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
      </div>
      
      <h4>Theme Colors</h4>
      <div className="colors">
        {colorThemes.map((theme) => (
          <span 
            key={theme.id} 
            className={theme.className} 
            onClick={() => setSkinColor(theme.hex)}
            style={{ 
              border: skinColor === theme.hex ? '2px solid var(--text-black-900)' : 'none',
              transform: skinColor === theme.hex ? 'scale(1.1)' : 'none'
            }}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default StyleSwitcher;

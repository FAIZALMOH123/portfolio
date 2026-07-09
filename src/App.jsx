import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import StyleSwitcher from './components/StyleSwitcher';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [backSection, setBackSection] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  
  // Theme Mode (Dark/Light) State
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('theme-mode') || 'light';
  });

  // Skin Color State
  const [skinColor, setSkinColor] = useState(() => {
    return localStorage.getItem('skin-color') || '#ec1839';
  });

  // Effect to handle dark mode body toggle
  useEffect(() => {
    if (themeMode === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme-mode', themeMode);
  }, [themeMode]);

  // Effect to handle CSS skin color variable
  useEffect(() => {
    document.documentElement.style.setProperty('--skin-color', skinColor);
    localStorage.setItem('skin-color', skinColor);
  }, [skinColor]);

  // Handle direct section navigation (like from Home "Contact Me" button)
  const handleNavigate = (targetId) => {
    if (targetId === currentSection) return;
    setBackSection(currentSection);
    setCurrentSection(targetId);
  };

  return (
    <div className="main-container">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentSection={currentSection} 
        setCurrentSection={setCurrentSection} 
        setBackSection={setBackSection}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      {/* Main Content Sections */}
      <div className="main-content">
        <Home 
          isActive={currentSection === 'home'} 
          isBack={backSection === 'home'} 
          onNavigate={handleNavigate}
          mobileNavOpen={mobileNavOpen}
        />
        
        <About 
          isActive={currentSection === 'about'} 
          isBack={backSection === 'about'} 
          onNavigate={handleNavigate}
          mobileNavOpen={mobileNavOpen}
        />

        <Projects 
          isActive={currentSection === 'projects'} 
          isBack={backSection === 'projects'} 
          mobileNavOpen={mobileNavOpen}
        />

        <Certificates 
          isActive={currentSection === 'certificates'} 
          isBack={backSection === 'certificates'} 
          mobileNavOpen={mobileNavOpen}
        />

        <Contact 
          isActive={currentSection === 'contact'} 
          isBack={backSection === 'contact'} 
          mobileNavOpen={mobileNavOpen}
        />
      </div>

      {/* Persistent Color & Theme Switcher */}
      <StyleSwitcher 
        themeMode={themeMode} 
        setThemeMode={setThemeMode} 
        skinColor={skinColor} 
        setSkinColor={setSkinColor} 
      />
    </div>
  );
}

export default App;

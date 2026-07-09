import React from 'react';

const Sidebar = ({ currentSection, setCurrentSection, setBackSection, mobileNavOpen, setMobileNavOpen }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa fa-home' },
    { id: 'about', label: 'About', icon: 'fa-solid fa-user-tie' },
    { id: 'projects', label: 'Projects', icon: 'fa-solid fa-briefcase' },
    { id: 'certificates', label: 'Certificate', icon: 'fa-solid fa-certificate' },
    { id: 'contact', label: 'Contact', icon: 'fa-solid fa-address-book' }
  ];

  const handleNavClick = (targetId) => {
    if (targetId === currentSection) return;
    
    // Set the back-section for the exit slide animation
    setBackSection(currentSection);
    setCurrentSection(targetId);
    
    // Auto-close sidebar on mobile
    if (mobileNavOpen) {
      setMobileNavOpen(false);
    }
  };

  return (
    <div className={`aside ${mobileNavOpen ? 'open' : ''}`}>
      <div className="logo">
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <span>Faizal</span>
        </a>
      </div>
      <div 
        className={`nav-toggle ${mobileNavOpen ? 'open' : ''}`} 
        onClick={() => setMobileNavOpen(!mobileNavOpen)}
      >
        <span></span>
      </div>
      <ul className="nav">
        {navItems.map((item) => (
          <li key={item.id}>
            <a 
              href={`#${item.id}`} 
              className={currentSection === item.id ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              <i className={item.icon}></i>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

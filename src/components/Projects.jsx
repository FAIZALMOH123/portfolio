import React from 'react';

const Projects = ({ isActive, isBack, mobileNavOpen }) => {
  const projectList = [
    {
      title: 'Weather App',
      icon: 'fa-solid fa-cloud-sun',
      description: 'Developed a fully responsive weather application using React.js. Integrated third-party weather APIs to fetch and dynamically render real-time weather forecasts, temperature, humidity, and location-based weather updates across cities in India. Features robust API error handling and sleek UI layouts.'
    },
    {
      title: 'Transport Management System',
      icon: 'fa-solid fa-truck',
      description: 'Built a web-based transport management interface using HTML, CSS, and JavaScript. Designed a clean dashboard to manage and verify vehicle registrations digitally. Implemented front-end search filtering and validation checks, reducing record checking time and replacing manual verification workflows.'
    },
    {
      title: 'E-Commerce Website',
      icon: 'fa-solid fa-cart-shopping',
      description: 'Developed a functional front-end e-commerce store using HTML, CSS, and JavaScript. Created dynamic interfaces for browsing products, filtering categories, viewing cart totals, and pagination-driven list screens. Optimized layout responsiveness for both desktop and mobile viewing.'
    }
  ];

  return (
    <section 
      className={`service section ${isActive ? 'active' : ''} ${isBack ? 'back-section' : ''} ${mobileNavOpen ? 'open' : ''}`} 
      id="service"
    >
      <div className="container">
        <div className="row">
          <div className="section-title padd-15">
            <h2>Projects</h2>
          </div>
        </div>
        <div className="row">
          {projectList.map((project, index) => (
            <div className="service-item padd-15" key={index}>
              <div className="service-item-inner">
                <div className="icon">
                  <i className={project.icon}></i>
                </div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

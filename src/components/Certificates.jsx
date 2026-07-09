import React, { useState } from 'react';
import certFaizal from '../assets/Mohammed Faizal.jpg';

const Certificates = ({ isActive, isBack, mobileNavOpen }) => {
  const [selectedImg, setSelectedImg] = useState(null);

  const certificates = [
    { src: certFaizal, title: 'MERN Stack Development Certificate' }
  ];

  return (
    <section 
      className={`portfolio section ${isActive ? 'active' : ''} ${isBack ? 'back-section' : ''} ${mobileNavOpen ? 'open' : ''}`} 
      id="portfolio"
    >
      <div className="container">
        <div className="row">
          <div className="section-title padd-15">
            <h2>Certificates</h2>
          </div>
        </div>
        <div className="row">
          <div className="portfolio-heading padd-15">
            <h2>My Certificates</h2>
          </div>
        </div>
        <div className="row">
          {certificates.map((cert, index) => (
            <div 
              className="portfolio-item padd-15" 
              key={index}
              onClick={() => setSelectedImg(cert.src)}
            >
              <div className="portfolio-item-inner">
                <div className="portfolio-img">
                  <img src={cert.src} alt={cert.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      {selectedImg && (
        <div className="lightbox-modal" onClick={() => setSelectedImg(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox-close" onClick={() => setSelectedImg(null)}>&times;</span>
            <img src={selectedImg} alt="Fullscreen Certificate" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;

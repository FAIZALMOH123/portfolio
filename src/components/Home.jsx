import React, { useState, useEffect } from 'react';
import heroImg from '../assets/FaizalProfilePhoto.png';

const TypingEffect = ({ strings, typeSpeed = 100, backSpeed = 60, delay = 2000 }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIndex, setLoopIndex] = useState(0);
  const [speed, setSpeed] = useState(typeSpeed);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const currentString = strings[loopIndex % strings.length];
      
      if (!isDeleting) {
        setText(currentString.substring(0, text.length + 1));
        setSpeed(typeSpeed);

        if (text.length + 1 === currentString.length) {
          setIsDeleting(true);
          setSpeed(delay); // Wait before backspacing
        }
      } else {
        setText(currentString.substring(0, text.length - 1));
        setSpeed(backSpeed);

        if (text.length === 0) {
          setIsDeleting(false);
          setLoopIndex(loopIndex + 1);
          setSpeed(typeSpeed); // Wait a bit before typing next word
        }
      }
    };

    timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopIndex, speed, strings, typeSpeed, backSpeed, delay]);

  return <span className="typing">{text}</span>;
};

const Home = ({ isActive, isBack, onNavigate, mobileNavOpen }) => {
  const professions = [
    "Backend Developer",
    "Full Stack Developer",
    "MERN Stack Developer"
  ];

  return (
    <section
      className={`home section ${isActive ? "active" : ""} ${isBack ? "back-section" : ""} ${mobileNavOpen ? "open" : ""}`}
      id="home"
    >
      <div className="container">
        <div className="row">
          <div className="home-info padd-15">
            <h3 className="hello">
              Hello, My name is <span className="name">Mohammed Faizal</span>
            </h3>
            <h3 className="my-profession">
              I'm a <TypingEffect strings={professions} />
            </h3>
            <p>
              Backend Developer with 6+ months of hands-on experience building
              REST APIs and managing databases at a service-based startup.
              Skilled in Express.js, Fastify, PostgreSQL, and Firebase, with
              proven ability to independently own backend modules and resolve
              API integration issues in collaboration with frontend teams.
              Currently expanding into full stack development with React, backed
              by an MERN Stack certification and self-directed project work.
            </p>
            <div style={{ display: "flex", gap: "15px" }}>
              <a
                href="/Mohammed_Faizal_Resume.docx"
                download="Mohammed_Faizal_Resume.docx"
                className="btn"
              >
                Download CV
              </a>
              <a
                href="#contact"
                className="btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="home-img padd-15">
            <img src={heroImg} alt="Mohammed Faizal Hero" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

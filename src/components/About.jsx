import React, { useState, useEffect } from 'react';

const About = ({ isActive, isBack, onNavigate, mobileNavOpen }) => {
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    if (isActive) {
      // Trigger skill animation after a small delay when section becomes active
      const timer = setTimeout(() => {
        setAnimateSkills(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setAnimateSkills(false);
    }
  }, [isActive]);

  const personalInfo = [
    { label: 'BirthDay', value: '17 June 2004' },
    { label: 'Age', value: '22' },
    { label: 'GitHub', value: 'mohammed-faizal' },
    { label: 'Email', value: 'faizalmohammed9787@gmail.com' },
    { label: 'Degree', value: 'B.Sc. Computer Science' },
    { label: 'Phone', value: '+91 97879 06272' },
    { label: 'City', value: 'Coimbatore, Tamil Nadu' },
    { label: 'Language', value: 'Tamil, English' }
  ];

  const skills = [
    { name: 'Express.js', percent: '85%' },
    { name: 'Fastify', percent: '75%' },
    { name: 'PostgreSQL', percent: '80%' },
    { name: 'Firebase', percent: '80%' },
    { name: 'React', percent: '70%' },
    { name: 'Node.js', percent: '80%' },
    { name: 'MongoDB', percent: '65%' },
    { name: 'HTML/CSS/JS', percent: '85%' }
  ];

  return (
    <section 
      className={`about section ${isActive ? 'active' : ''} ${isBack ? 'back-section' : ''} ${mobileNavOpen ? 'open' : ''}`}
      id="about"
    >
      <div className="container">
        <div className="row">
          <div className="section-title padd-15">
            <h2>About Me</h2>
          </div>
        </div>
        <div className="row">
          <div className="about-content padd-15">
            <div className="row">
              <div className="about-text padd-15">
                <h3>I'm Mohammed Faizal, a <span>Backend & Full Stack Developer</span></h3>
                <p>
                  I am a passionate developer from Coimbatore, Tamil Nadu, recently graduated with a 
                  <strong> B.Sc. Computer Science</strong> degree. I have over 6 months of hands-on 
                  experience as a Backend Developer Intern at a service-based startup (Codeflix), where I developed 
                  REST APIs, managed databases, and resolved API integration blocks in collaboration with frontend engineers.
                  I am hardworking, an eager learner, and certified in MERN Stack Development. My goal is to build robust, 
                  scalable backend systems while expanding my skills in full stack technologies like React.
                </p>
              </div>
            </div>
            <div className="row">
              {/* Personal Info Grid */}
              <div className="personal-info padd-15">
                <div className="row">
                  {personalInfo.map((info, index) => (
                    <div className="info-item padd-15" key={index}>
                      <p>
                        {info.label}: <span>{info.value}</span>
                      </p>
                    </div>
                  ))}
                </div>
                <div className="row">
                  <div className="buttons padd-15">
                    <a 
                      href="#contact" 
                      className="btn hire-me"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                    >
                      Hire Me
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Dynamic Skills Bars */}
              <div className="skills padd-15">
                <div className="row">
                  {skills.map((skill, index) => (
                    <div className="skill-item padd-15" key={index}>
                      <h5>{skill.name}</h5>
                      <div className="progress">
                        <div 
                          className="progress-in" 
                          style={{ width: animateSkills ? skill.percent : '0%' }}
                        ></div>
                        <div className="skill-percent">{skill.percent}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Timeline Row */}
            <div className="row">
              {/* Education Timeline */}
              <div className="education padd-15">
                <h3 className="title">Education</h3>
                <div className="row">
                  <div className="timeline-box">
                    <div className="timeline shadow-dark">
                      <div className="timeline-item">
                        <div className="circle-dot"></div>
                        <h3 className="timeline-date">
                          <i className="fa fa-calendar"></i> 2022 - 2025
                        </h3>
                        <h4 className="timeline-title">Bachelor of Computer Science</h4>
                        <p className="timeline-text">
                          Angappa College of Arts and Science, Affiliated to Bharathiar University.<br />
                          <strong>Coursework:</strong> Web Development, Database Management Systems, Data Structures.<br />
                          <strong>Year of Passing:</strong> 2025 | <strong>CGPA:</strong> 7.0
                        </p>
                      </div>
                      <div className="timeline-item">
                        <div className="circle-dot"></div>
                        <h3 className="timeline-date">
                          <i className="fa fa-calendar"></i> 2020 - 2022
                        </h3>
                        <h4 className="timeline-title">Higher Secondary Education (11th & 12th)</h4>
                        <p className="timeline-text">
                          City Corporation Higher Secondary School, Coimbatore.<br />
                          <strong>Stream:</strong> Computer Science | <strong>CGPA:</strong> 7.3
                        </p>
                      </div>
                      <div className="timeline-item">
                        <div className="circle-dot"></div>
                        <h3 className="timeline-date">
                          <i className="fa fa-calendar"></i> 2015 - 2020
                        </h3>
                        <h4 className="timeline-title">Secondary Education (6th to 10th)</h4>
                        <p className="timeline-text">
                          Corporation Higher Secondary School, Coimbatore.<br />
                          <strong>CGPA:</strong> 6.2
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Work Experience Timeline */}
              <div className="experience padd-15">
                <h3 className="title">Experience</h3>
                <div className="row">
                  <div className="timeline-box">
                    <div className="timeline shadow-dark">
                      <div className="timeline-item">
                        <div className="circle-dot"></div>
                        <h3 className="timeline-date">
                          <i className="fa fa-calendar"></i> Dec 2025 - Present
                        </h3>
                        <h4 className="timeline-title">Backend Developer — Intern</h4>
                        <p className="timeline-text">
                          <strong>Codeflix (Service-based Startup)</strong>
                          <ul>
                            <li>Developed and maintained REST APIs using Express.js and Fastify, independently delivering the authentication module.</li>
                            <li>Designed and optimized PostgreSQL and Firebase database tables, supporting scalable backend architecture and reliable data management.</li>
                            <li>Diagnosed and resolved API integration issues, restoring application functionality and reducing frontend blockers through HTTP debugging, server logs, and validation fixes.</li>
                            <li>Collaborated with a backend team to deliver the project on time, ensuring successful code reviews, testing, and deployment.</li>
                            <li>Participated in feature enhancements and bug fixes, improving application stability and supporting sprint-based development.</li>
                          </ul>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

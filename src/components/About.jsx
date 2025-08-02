import React from 'react';
import '../css/About.css';
import aboutImage from '../img/smooth.png';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              MERN Stack Developer & AI Enthusiast.
              <span className="line-break"></span>
              Building scalable backend systems and smart solutions.
            </p>
            <p className="about-paragraph">
              With 3 years of hands-on experience in full-stack development,
              <span className="line-break"></span>
              I specialize in building robust APIs, seamless UIs,
              <span className="line-break"></span>
              and integrating AI into real-world applications.
            </p>
            <p className="about-paragraph">
              From strategy to deployment, I deliver fast,
              <span className="line-break"></span>
              efficient, and intelligent solutions that move businesses forward.
            </p>
          </div>
          <div className="about-image">
            <img src={aboutImage} alt="About visual" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
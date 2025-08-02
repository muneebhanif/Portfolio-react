import Particles from './Particles';
import '../css/ParticleSelection.css'; // Ensure you have a CSS file for styling the particle selection

const ParticleSection = () => {
  return (
    <div className="particle-section-container">
      {/* Particles Background */}
    <Particles
  particleColors={['#000000', '#000000']}
  particleCount={250}
  particleSpread={7}
  particleBaseSize={180}
  sizeRandomness={0.3}
  speed={0.08}
  alphaParticles={true}
  moveParticlesOnHover={true}
/>
   <div className="particles-content">
        <h1>Welcome to My Portfolio</h1>
        <p>Building innovative digital experiences with modern web technologies</p>
        
        <div className="particles-buttons">
          <a href="#projects" className="btn-filled">
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default ParticleSection;
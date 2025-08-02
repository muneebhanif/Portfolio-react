import React from 'react';
import Body from './components/Body'; // Assuming you have a Body component
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '@fontsource/inter/400.css'; // Regular
import '@fontsource/inter/700.css';
import ScrollVelocity from './components/ScrollVelocity';
import About from './components/About';
import { ContainerScroll } from './components/container-scroll-animation';
import Github from './img/image.png'
import { TimelineDemo } from './components/TimelineDemo';
import  Footer  from './components/Footer';
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from './components/Navbar';
import { useState } from 'react';
import SkillsSection from './components/SkillSection';
import ContactSection from './components/ContactSection';
import ParticleSection from './components/ParticleSelection';
function App() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
    <Router>
      
      <Navbar>
  <NavBody>
    <NavbarLogo />

    <NavItems
      items={[
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Skills", link: "#skills" },
        { name: "Contact", link: "#contact" },
      ]}
    />

    <NavbarButton href="/contact" variant="primary">
      Let’s Talk
    </NavbarButton>
  </NavBody>

  {/* Mobile Navbar */}
  <MobileNav isOpen={isMobileMenuOpen}>
    <MobileNavHeader>
      <NavbarLogo />
      <MobileNavToggle
        isOpen={isMobileMenuOpen}
        onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
      />
    </MobileNavHeader>

    <MobileNavMenu isOpen={isMobileMenuOpen}>
      <a href="/" onClick={() => setMobileMenuOpen(false)}>Home</a>
      <a href="/about" onClick={() => setMobileMenuOpen(false)}>About</a>
      <a href="/services" onClick={() => setMobileMenuOpen(false)}>Services</a>
      <a href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
    </MobileNavMenu>
  </MobileNav>
</Navbar>



      <Routes>
        <Route path="/" element={<h1></h1>} />
        <Route path="/about" element={<h1></h1>} />
        <Route path="/services" element={<h1></h1>} />
        <Route path="/contact" element={<h1></h1>} />
      </Routes>
    </Router>


    <ParticleSection />

    {/* <div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Particles
    particleColors={['#000000', '#000000']}
    particleCount={200}
    particleSpread={10}
    speed={0.1}
    particleBaseSize={130}
    moveParticlesOnHover={true}
    alphaParticles={false}
    disableRotation={false}
  />
</div> */}
    {/* <section id="home">
    
    <Body />
    </section>
    
    <ScrollVelocity
  texts={['FULL-STACK DEVELOPER']} 
  
  className="custom-scroll-text"
/> */}
<section id="about">
<About />
</section>
<ContainerScroll
  titleComponent={
    <>
      <h1 className="text-4xl font-semibold text-black dark:text-black">
        Follow My Github <br />
        <span className="text-4xl text-black md:text-[6rem] font-bold mt-0 leading-none">
          For Latest Updates
        </span>
      </h1>
    </>
  }
>
  <img
    src={Github}
    alt="Scroll Animation"
    height={620}
    width={1300}
    className="mx-auto rounded-2xl object-cover h-full object-left-top"
    draggable={false}
  />

</ContainerScroll>

  <TimelineDemo />

<section id="skills">
    <SkillsSection />
    </section>

    <section id="contact">
    <ContactSection />
    </section>
 <Footer />

    </>

  );
}


export default App;
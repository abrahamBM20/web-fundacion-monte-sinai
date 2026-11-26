import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import WorkSection from '../components/sections/WorkSection';
import TeamSection from '../components/sections/TeamSection';
import ContactSection from '../components/sections/ContactSection';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Fundación Monte Sinaí Chile | Trazando un camino de esperanza</title>
        <meta 
          name="description" 
          content="Fundación cristiana dedicada a la ayuda, apoyo y servicio social hacia nuestra comunidad en Chile." 
        />
        <meta 
          name="keywords" 
          content="fundación cristiana, ayuda social, comunidad, esperanza, Chile, Monte Sinaí" 
        />
        <meta property="og:title" content="Fundación Monte Sinaí Chile" />
        <meta property="og:description" content="Trazando un camino de esperanza" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <TeamSection />
      <ContactSection />
    </>
  );
};

export default HomePage;
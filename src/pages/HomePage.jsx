import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import WorkSection from '../components/sections/WorkSection';
import TeamSection from '../components/sections/TeamSection';
import ContactSection from '../components/sections/ContactSection';
import { fundacionInfo } from '../data';

const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: fundacionInfo.nombre,
  url: 'https://www.fundacionmontesinaichile.cl/',
  logo: 'https://www.fundacionmontesinaichile.cl/logo.png',
  description: 'Fundación cristiana en Santiago de Chile dedicada a la ayuda social, el acompañamiento y la capacitación comunitaria.',
  foundingDate: '2023-05-11',
  email: fundacionInfo.contacto.email,
  telephone: fundacionInfo.contacto.telefono,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Santiago',
    addressCountry: 'CL'
  },
  areaServed: {
    '@type': 'City',
    name: 'Santiago'
  },
  sameAs: [fundacionInfo.contacto.facebook]
};

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Fundación Monte Sinaí Chile | Ayuda social en Santiago</title>
        <meta 
          name="description" 
          content="Fundación Monte Sinaí Chile brinda ayuda social, acompañamiento a personas y familias, campañas solidarias y capacitación comunitaria en Santiago." 
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:url" content="https://www.fundacionmontesinaichile.cl/" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:site_name" content="Fundación Monte Sinaí Chile" />
        <meta property="og:title" content="Fundación Monte Sinaí Chile | Ayuda social en Santiago" />
        <meta property="og:description" content="Ayuda social, acompañamiento y capacitación comunitaria para personas y familias de Santiago." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.fundacionmontesinaichile.cl/logo.png" />
        <meta property="og:image:alt" content="Logo de Fundación Monte Sinaí Chile" />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">
          {JSON.stringify(organizationStructuredData)}
        </script>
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
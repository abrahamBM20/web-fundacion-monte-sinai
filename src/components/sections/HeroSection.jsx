import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHandsHelping } from 'react-icons/fa';
import { fundacionInfo, versiculos } from '../../data';
import Button from '../common/Button';

const HeroContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.gradients.hero};
  position: relative;
  overflow: hidden;
  padding: 150px 0 60px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-top: 120px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-top: 110px;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`;

const HeroText = styled.div`
  h1 {
    color: ${({ theme }) => theme.colors.white};
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    margin-bottom: ${({ theme }) => theme.spacing.md};
    
    .hero-name {
      display: inline-block;
      white-space: nowrap;
    }

    .hero-highlight {
      color: ${({ theme }) => theme.colors.secondary};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    h1 .hero-name {
      white-space: normal;
    }
  }
  
  p {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.25rem;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
  }
`;

const HeroStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  grid-column: 1 / -1;
  margin: 0;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  
  .number {
    font-size: 2.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.secondary};
    display: block;
    font-family: ${({ theme }) => theme.fonts.heading};
  }
  
  .label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    margin-top: 5px;
  }
`;

const HeroImage = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 390px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const ImpactPanel = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  width: min(100%, 440px);
  min-height: 340px;
  padding: ${({ theme }) => theme.spacing['3xl']};
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: 0 24px 60px rgba(5, 12, 38, 0.3);
  backdrop-filter: blur(14px);
  text-align: center;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    pointer-events: none;
  }

  &::before {
    width: 290px;
    height: 290px;
  }

  &::after {
    width: 360px;
    height: 360px;
    border-color: rgba(249, 130, 31, 0.18);
  }

  img {
    z-index: 1;
    width: min(100%, 300px);
    max-height: 260px;
    object-fit: contain;
    padding: ${({ theme }) => theme.spacing.xl};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 16px 40px rgba(5, 12, 38, 0.2);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

const VersiculoContainer = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(5px);
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border-left: 4px solid ${({ theme }) => theme.colors.secondary};
  margin: ${({ theme }) => theme.spacing.lg} 0;
  
  .versiculo-texto {
    color: rgba(255, 255, 255, 0.9);
    font-style: italic;
    font-size: 1.1rem;
    font-family: ${({ theme }) => theme.fonts.secondary};
  }
  
  .versiculo-ref {
    color: ${({ theme }) => theme.colors.secondary};
    font-weight: 600;
    display: block;
    margin-top: 5px;
  }
`;

const HeroSection = () => {
  const randomVersiculo = versiculos[Math.floor(Math.random() * versiculos.length)];
  
  return (
    <HeroContainer id="inicio">
      <HeroContent>
        <HeroText>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>
              <span className="hero-name">{fundacionInfo.nombre}</span>
              <br />
              <span className="hero-highlight">{fundacionInfo.eslogan}</span>
            </h1>
            <p>{fundacionInfo.descripcion}</p>
          </motion.div>
          
          <VersiculoContainer
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="versiculo-texto">"{randomVersiculo.texto}"</span>
            <span className="versiculo-ref">— {randomVersiculo.referencia}</span>
          </VersiculoContainer>
          
          <ButtonGroup>
            <Button 
              variant="secondary" 
              size="large"
              as="a"
              href="#contacto"
            >
              <FaHandsHelping style={{ marginRight: '8px' }} />
              Colabora con nosotros
            </Button>
            <Button 
              variant="outline-light"
              size="large"
              as="a"
              href="#quienes-somos"
            >
              Conócenos
            </Button>
          </ButtonGroup>
          
        </HeroText>
        
        <HeroImage
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ImpactPanel>
            <img src="/logo.png" alt="Fundación Monte Sinaí Chile" />
          </ImpactPanel>
        </HeroImage>

        <HeroStats>
          <StatItem
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="number">{fundacionInfo.estadisticas.familiasAyudadas}+</span>
            <span className="label">Familias Ayudadas</span>
          </StatItem>
          <StatItem
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="number">{fundacionInfo.estadisticas.voluntarios}+</span>
            <span className="label">Voluntarios</span>
          </StatItem>
          <StatItem
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <span className="number">{fundacionInfo.estadisticas.proyectos}+</span>
            <span className="label">Proyectos Realizados</span>
          </StatItem>
        </HeroStats>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;
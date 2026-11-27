import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHandsHelping } from 'react-icons/fa';
import { fundacionInfo, versiculos } from '../../data';
import Button from '../common/Button';

const HeroContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(115deg, #17234F 0%, #243987 58%, #3049A8 100%);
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
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 3rem;
  align-items: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 1rem;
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
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
  }
`;

const StatItem = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  
  .number {
    font-size: 2.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.secondary};
    display: block;
    font-family: ${({ theme }) => theme.fonts.heading};
  }
  
  .label {
    color: rgba(255, 255, 255, 0.82);
    font-size: 0.9rem;
    margin-top: 5px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.7rem 0.35rem;
    border-radius: ${({ theme }) => theme.borderRadius.md};

    .number {
      font-size: clamp(1.25rem, 5vw, 1.8rem);
      line-height: 1.1;
    }

    .label {
      margin-top: 0.25rem;
      font-size: clamp(0.7rem, 3vw, 0.85rem);
      line-height: 1.2;
    }
  }
`;

const HeroImage = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 440px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const ImpactPanel = styled.div`
  display: grid;
  place-items: center;
  width: min(100%, 560px);
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 24px 60px rgba(5, 12, 38, 0.22);

  img {
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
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
  background: rgba(255, 255, 255, 0.08);
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border-left: 4px solid ${({ theme }) => theme.colors.secondary};
  margin: ${({ theme }) => theme.spacing.lg} 0;
  
  .versiculo-texto {
    color: rgba(255, 255, 255, 0.94);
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
            <img src="/images/hero/inicio4.jpeg" alt="Miembros de la Fundación Monte Sinaí Chile" />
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
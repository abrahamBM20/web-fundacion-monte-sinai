import styled from 'styled-components';
import { motion } from 'framer-motion';
import {
  FaBriefcase,
  FaHandHoldingHeart,
  FaHandsHelping,
  FaHeart,
  FaLaptop,
  FaMicrophone,
  FaPrayingHands,
  FaSnowflake,
  FaChurch
} from 'react-icons/fa';
import { fundacionInfo } from '../../data';
import Card from '../common/Card';

const AboutContainer = styled.section`
  background: #E8ECFA;
  padding-bottom: 3.5rem;
`;
const HistoriaContainer = styled(motion.div)`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing['3xl']};
  border: 1px solid #E5E7EB;
  border-left: 5px solid ${({ theme }) => theme.colors.secondary};
  box-shadow: ${({ theme }) => theme.shadows.md};
  
  h3 {
    color: ${({ theme }) => theme.colors.primary};
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    
    svg {
      color: ${({ theme }) => theme.colors.secondary};
      font-size: 1.5rem;
    }
  }
  
  p {
    color: ${({ theme }) => theme.colors.darkGray};
    line-height: 1.8;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    white-space: pre-line;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  .historia-texto {
    font-size: 1.05rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.lg};
    border-left-width: 4px;
  }
`;

const HistoriaLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const HistoriaTextGrid = styled.div`
  min-width: 0;

  p:last-child {
    margin-bottom: 0;
  }
`;

const HistoriaFigure = styled.figure`
  width: 100%;
  max-width: 620px;
  justify-self: center;
  margin: 0;
  overflow: hidden;
  border: 1px solid #E5E7EB;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.navy};
  box-shadow: ${({ theme }) => theme.shadows.md};

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: contain;
  }

  video {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: contain;
    background: #111A3A;
  }

`;

const HistoriaVersiculo = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.softOrange};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-style: italic;
  color: ${({ theme }) => theme.colors.primary};
  border-left: 3px solid ${({ theme }) => theme.colors.secondary};
  
  .versiculo {
    font-family: ${({ theme }) => theme.fonts.secondary};
    font-size: 1.1rem;
  }
  
  .referencia {
    display: block;
    margin-top: 5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.secondary};
    font-style: normal;
  }
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-top: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const AboutCard = styled(Card)`
  border: 1px solid #E5E7EB;
  border-top: 3px solid ${({ $accent, theme }) => $accent || theme.colors.secondary};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ValueItem = styled(motion.div)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  transition: all ${({ theme }) => theme.transitions.normal};
  border: 1px solid #E5E7EB;
  border-top: 4px solid ${({ theme }) => theme.colors.secondary};
  box-shadow: ${({ theme }) => theme.shadows.md};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
  
  svg {
    font-size: 2.5rem;
    color: ${({ theme }) => theme.colors.secondary};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
  
  h4 {
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }
  
  p {
    font-size: 0.9rem;
    margin-bottom: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const valueIcons = [
  FaHandsHelping,
  FaSnowflake,
  FaBriefcase,
  FaLaptop,
  FaMicrophone,
  FaHandHoldingHeart
];

const HistoriaSection = () => {
  // Dividir la historia en párrafos si tiene saltos de línea
  const parrafos = fundacionInfo.historia.split('\n\n').filter(p => p.trim());
  const frasesClave = ['11 de mayo de 2023', 'operativos solidarios', 'integración laboral'];
  
  return (
    <HistoriaContainer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h3>
        <FaChurch />
        Nuestra Historia
      </h3>
      
      <HistoriaLayout>
        <HistoriaTextGrid>
          {parrafos.map((parrafo, index) => (
            <p key={index} className="historia-texto">
              {parrafo.split(/(11 de mayo de 2023|operativos solidarios|integración laboral)/gi).map((fragmento, fragmentoIndex) => (
                frasesClave.includes(fragmento.toLocaleLowerCase('es'))
                  ? <strong key={fragmentoIndex}>{fragmento}</strong>
                  : fragmento
              ))}
            </p>
          ))}
        </HistoriaTextGrid>

        <HistoriaFigure>
          <video
            controls
            playsInline
            preload="metadata"
            aria-label="Video de la Fundación Monte Sinaí Chile"
          >
            <source src="/videos/videoFun.mp4" type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>
          <img
            src="/images/galeria/lanzamiento.jpeg"
            alt="Lanzamiento de la Fundación Monte Sinaí Chile, con una expositora y el logo proyectado en pantalla"
            loading="lazy"
            decoding="async"
          />
        </HistoriaFigure>
      </HistoriaLayout>
      
      <HistoriaVersiculo>
        <span className="versiculo">
          "Ama al Señor tu Dios con todo tu corazón y con toda tu alma y con toda tu mente... 
          y ama a tu prójimo como a ti mismo."
        </span>
        <span className="referencia">— Mateo 22:37-39</span>
      </HistoriaVersiculo>
    </HistoriaContainer>
  );
};
const AboutSection = () => {
  return (
    <AboutContainer id="quienes-somos">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ¿Quiénes Somos?
        </motion.h2>

        <HistoriaSection />

        <AboutGrid>
          <AboutCard $accent="#F9821F">
            <IconWrapper>
              <FaHeart />
            </IconWrapper>
            <h3>Nuestra Misión</h3>
            <p>{fundacionInfo.mision}</p>
          </AboutCard>
          
          <AboutCard $accent="#35A312">
            <IconWrapper>
              <FaPrayingHands />
            </IconWrapper>
            <h3>Nuestra Visión</h3>
            <p>{fundacionInfo.vision}</p>
          </AboutCard>
        </AboutGrid>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 style={{ textAlign: 'center', marginTop: '3rem' }}>
            Áreas de trabajo
          </h3>
          <ValuesGrid>
            {fundacionInfo.valores.map((valor, index) => {
              const ValueIcon = valueIcons[index];

              return (
                <ValueItem
                  key={valor.nombre}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ValueIcon />
                  <h4>{valor.nombre}</h4>
                  <p>{valor.descripcion}</p>
                </ValueItem>
              );
            })}
          </ValuesGrid>
        </motion.div>
      </div>
    </AboutContainer>
  );
};

export default AboutSection;
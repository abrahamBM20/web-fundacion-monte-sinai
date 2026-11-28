import styled from 'styled-components';
import { FaFacebook, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { fundacionInfo } from '../../data';
import { Link } from 'react-router-dom';

const FooterContainer = styled.footer`
  position: relative;
  overflow: hidden;
  background: rgba(17, 26, 58, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing['4xl']} 0 ${({ theme }) => theme.spacing.md};
  border-top: 1px solid rgba(255, 255, 255, 0.16);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ theme }) => theme.gradients.blueDark};
    opacity: 0.72;
    z-index: -1;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-top: ${({ theme }) => theme.spacing['3xl']};
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  position: relative;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const FooterSection = styled.div`
  h4 {
    color: ${({ theme }) => theme.colors.secondary};
    margin-bottom: ${({ theme }) => theme.spacing.md};
    font-size: 1.25rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: ${({ theme }) => theme.borderRadius.full};
  color: ${({ theme }) => theme.colors.white};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-3px);
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: rgba(255, 255, 255, 0.8);
  overflow-wrap: anywhere;
  
  svg {
    color: ${({ theme }) => theme.colors.secondary};
    min-width: 20px;
  }
`;

const BottomBar = styled.div`
  max-width: 1200px;
  margin: ${({ theme }) => theme.spacing.xl} auto 0;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;

  p {
    color: rgba(255, 255, 255, 0.8);
  }
`;

const PrivacyLink = styled(Link)`
  display: inline-block;
  margin-top: ${({ theme }) => theme.spacing.xs};
  color: rgba(255, 255, 255, 0.9);
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${({ theme }) => theme.colors.secondaryLight};
  }
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h4>{fundacionInfo.nombre}</h4>
          <p>{fundacionInfo.descripcion}</p>
          <p style={{ fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.6)' }}>
            "{fundacionInfo.eslogan}"
          </p>
          <SocialLinks>
            <SocialLink href={fundacionInfo.contacto.facebook} target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </SocialLink>
            <SocialLink href={fundacionInfo.contacto.instagram} target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </SocialLink>
            <SocialLink href={fundacionInfo.contacto.youtube} target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </SocialLink>
          </SocialLinks>
        </FooterSection>
        
        <FooterSection>
          <h4>Contacto</h4>
          <ContactItem>
            <FaEnvelope />
            <a href={`mailto:${fundacionInfo.contacto.email}`} style={{ color: 'rgba(255,255,255,0.8)' }}>
              {fundacionInfo.contacto.email}
            </a>
          </ContactItem>
          <ContactItem>
            <FaPhone />
            <a href={`tel:${fundacionInfo.contacto.telefono}`} style={{ color: 'rgba(255,255,255,0.8)' }}>
              {fundacionInfo.contacto.telefonoDisplay}
            </a>
          </ContactItem>
          <ContactItem>
            <FaMapMarkerAlt />
            <span>{fundacionInfo.contacto.direccion}</span>
          </ContactItem>
        </FooterSection>
        
        <FooterSection>
          <h4>Enlaces Rápidos</h4>
          <ContactItem as="a" href="#inicio" style={{ cursor: 'pointer' }}>
            Inicio
          </ContactItem>
          <ContactItem as="a" href="#quienes-somos" style={{ cursor: 'pointer' }}>
            Quiénes Somos
          </ContactItem>
          <ContactItem as="a" href="#trabajo" style={{ cursor: 'pointer' }}>
            Nuestro Trabajo
          </ContactItem>
          <ContactItem as="a" href="#equipo" style={{ cursor: 'pointer' }}>
            Equipo
          </ContactItem>
          <ContactItem as="a" href="#contacto" style={{ cursor: 'pointer' }}>
            Contacto
          </ContactItem>
        </FooterSection>
      </FooterContent>
      
      <BottomBar>
        <p>© {currentYear} {fundacionInfo.nombre}. Todos los derechos reservados.</p>
        <PrivacyLink to="/privacidad">Política de Privacidad</PrivacyLink>
        <p style={{ marginTop: '5px', fontSize: '0.75rem' }}>
          Trazando un camino de esperanza 
        </p>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaFacebook, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { equipoDirectiva } from '../../data';
import Card from '../common/Card';

const TeamContainer = styled.section`
  background: #FFF3E6;
  padding: 3rem 0;

  h2 {
    margin-bottom: 0.75rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 2.5rem 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 0;
  }
`;

const TeamGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const TeamCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  text-align: left;
  border: 1px solid #E5E7EB;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
  }
`;

const TeamDetails = styled.div`
  flex: 1;
`;

const TeamImage = styled.div`
  position: relative;
  flex: 0 0 120px;
  width: 120px;
  height: 120px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  overflow: hidden;
  border: 4px solid #FDE3CE;
  background: #FFF3E8;

  &::before {
    content: ${({ $initials }) => `"${$initials}"`};
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.secondaryDark};
    font-size: 2.5rem;
    font-weight: 700;
  }
  
  img {
    position: relative;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const TeamName = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  overflow-wrap: anywhere;
`;

const TeamRole = styled.p`
  color: ${({ theme }) => theme.colors.secondaryDark};
  font-weight: 600;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: 0.95rem;
`;

const TeamBio = styled.p`
  font-size: 0.95rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const TeamGroupTitle = styled.h3`
  margin: 1.5rem 0 0;
  color: ${({ theme }) => theme.colors.navy};
  text-align: center;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 1rem;
  margin-top: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    justify-content: center;
  }
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid #E5E7EB;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  color: ${({ theme }) => theme.colors.dark};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background: #F3F4F6;
    border-color: #D1D5DB;
    color: ${({ theme }) => theme.colors.dark};
    transform: translateY(-3px);
  }
`;

const TeamSection = () => {
  const groups = [...new Set(equipoDirectiva.map((miembro) => miembro.grupo))];

  return (
    <TeamContainer id="equipo">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Directorio y equipo de apoyo
        </motion.h2>
        
        <motion.p
          style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 1rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Conoce a las personas que integran el Directorio y apoyan la labor institucional de la fundación.
        </motion.p>
        
        {groups.map((grupo) => (
          <section key={grupo} aria-label={grupo}>
            <TeamGroupTitle>{grupo}</TeamGroupTitle>
            <TeamGrid>
              {equipoDirectiva.filter((miembro) => miembro.grupo === grupo).map((miembro, index) => (
                <TeamCard
                  key={miembro.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <TeamImage $initials={miembro.nombre.split(' ').map(nombre => nombre[0]).join('').slice(0, 2)}>
                    <img
                      src={miembro.foto}
                      alt={miembro.nombre}
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />
                  </TeamImage>
                  <TeamDetails>
                    <TeamName>{miembro.nombre}</TeamName>
                    <TeamRole>{miembro.cargo}</TeamRole>
                    <TeamBio>{miembro.bio}</TeamBio>
                    {miembro.redes && (
                      <SocialLinks>
                        {miembro.redes.facebook && (
                          <SocialLink href={miembro.redes.facebook} target="_blank" rel="noopener noreferrer" aria-label={`Facebook de ${miembro.nombre}`}>
                            <FaFacebook />
                          </SocialLink>
                        )}
                        {miembro.redes.linkedin && (
                          <SocialLink href={miembro.redes.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${miembro.nombre}`}>
                            <FaLinkedin />
                          </SocialLink>
                        )}
                        {miembro.redes.email && (
                          <SocialLink href={`mailto:${miembro.redes.email}`} aria-label={`Email de ${miembro.nombre}`}>
                            <FaEnvelope />
                          </SocialLink>
                        )}
                      </SocialLinks>
                    )}
                  </TeamDetails>
                </TeamCard>
              ))}
            </TeamGrid>
          </section>
        ))}
      </div>
    </TeamContainer>
  );
};

export default TeamSection;
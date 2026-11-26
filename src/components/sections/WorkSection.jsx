import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCalendar, FaTag } from 'react-icons/fa';
import { galeriaTrabajos } from '../../data';
import Card from '../common/Card';
import SectionDivider from '../common/SectionDivider';

const WorkContainer = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: #F3FAF2;

  .container {
    position: relative;
    z-index: 2;
  }

  h2,
  > .container > p {
    color: ${({ theme }) => theme.colors.dark};
  }
`;

const WorkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const WorkCard = styled(Card)`
  overflow: hidden;
  padding: 0;
  
  &:hover {
    transform: translateY(-10px);
  }
`;

const WorkImage = styled.div`
  position: relative;
  overflow: hidden;
  height: 250px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 210px;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${({ theme }) => theme.transitions.slow};
  }
  
  &:hover img {
    transform: scale(1.1);
  }
`;

const WorkContent = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const WorkMeta = styled.div`
  display: flex;
  gap: 1rem;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray};
  
  span {
    display: flex;
    align-items: center;
    gap: 5px;
  }
`;

const WorkTitle = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const WorkDescription = styled.p`
  margin-bottom: 0;
`;

const CategoryBadge = styled.span`
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  padding: 4px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-block;
`;

const WorkSection = () => {
  return (
    <WorkContainer id="trabajo">
      <SectionDivider position="top" />
      <SectionDivider position="bottom" />
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Nuestro Trabajo
        </motion.h2>
        
        <motion.p
          style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Conoce los proyectos y misiones que hemos realizado gracias al apoyo de nuestra comunidad y a la guía de Dios.
        </motion.p>
        
        <WorkGrid>
          {galeriaTrabajos.map((trabajo, index) => (
            <WorkCard
              key={trabajo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <WorkImage>
                <img src={trabajo.imagen} alt={trabajo.titulo} />
              </WorkImage>
              <WorkContent>
                <CategoryBadge>{trabajo.categoria}</CategoryBadge>
                <WorkTitle>{trabajo.titulo}</WorkTitle>
                <WorkDescription>{trabajo.descripcion}</WorkDescription>
                <WorkMeta>
                  <span>
                    <FaCalendar />
                    {trabajo.fecha}
                  </span>
                </WorkMeta>
              </WorkContent>
            </WorkCard>
          ))}
        </WorkGrid>
      </div>
    </WorkContainer>
  );
};

export default WorkSection;
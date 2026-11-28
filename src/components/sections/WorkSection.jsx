import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCalendar, FaChevronLeft, FaChevronRight, FaEye, FaHandsHelping, FaTimes } from 'react-icons/fa';
import { galeriaTrabajos } from '../../data';
import Card from '../common/Card';

const WorkContainer = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: #E6F1E2;
  padding: 3.5rem 0;

  .container {
    position: relative;
    z-index: 1;
  }

  h2,
  > .container > p {
    color: ${({ theme }) => theme.colors.dark};
  }
`;

const WorkGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    gap: 1.5rem;
  }
`;

const WorkCard = styled(Card)`
  flex: 0 1 calc((100% - 4rem) / 3);
  min-width: 0;
  overflow: hidden;
  padding: 0;
  border: 1px solid #DCE7D8;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    flex-basis: calc((100% - 1.5rem) / 2);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-basis: 100%;
  }
`;

const WorkImage = styled.div`
  position: relative;
  overflow: hidden;
  height: 200px;
  display: grid;
  place-items: center;
  background: #F3F6F1;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 170px;
  }

  .image-placeholder {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.accentDark};

    svg {
      font-size: 3.25rem;
    }
  }

  img {
    position: relative;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

const CarouselButton = styled.button`
  position: absolute;
  top: 50%;
  left: ${({ $direction }) => $direction === 'previous' ? '10px' : 'auto'};
  right: ${({ $direction }) => $direction === 'next' ? '10px' : 'auto'};
  z-index: 2;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  background: rgba(17, 26, 58, 0.82);
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  transform: translateY(-50%);
  transition: background ${({ theme }) => theme.transitions.fast}, transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.navy};
    transform: translateY(-50%) scale(1.06);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.secondary};
    outline-offset: 3px;
  }
`;

const CarouselCount = styled.span`
  position: absolute;
  right: 10px;
  bottom: 10px;
  z-index: 2;
  padding: 3px 9px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: rgba(17, 26, 58, 0.82);
  color: ${({ theme }) => theme.colors.white};
  font-size: 0.75rem;
  line-height: 1.4;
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

const ViewButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: 0.6rem 1rem;
  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.softOrange};
  color: ${({ theme }) => theme.colors.navy};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background ${({ theme }) => theme.transitions.fast}, color ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.white};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.secondary};
    outline-offset: 3px;
  }
`;

const DetailsDialog = styled.dialog`
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(960px, calc(100vw - 2rem));
  max-width: 960px;
  max-height: 90vh;
  max-height: 90dvh;
  padding: 0;
  overflow: auto;
  border: 0;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.dark};
  box-shadow: ${({ theme }) => theme.shadows.xl};

  &:not([open]) {
    display: none;
  }

  &::backdrop {
    background: rgba(10, 16, 40, 0.78);
    backdrop-filter: blur(3px);
  }
`;

const DetailsLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const DetailsVisual = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  min-height: 320px;
  height: min(74vh, 680px);
  background: #F3F6F1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: min(48vh, 420px);
    min-height: 220px;
  }
`;

const ImageFallback = styled.div`
  display: grid;
  justify-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.gray};
  text-align: center;

  svg {
    font-size: 3rem;
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

const DetailsContent = styled.div`
  position: relative;
  align-self: center;
  padding: ${({ theme }) => theme.spacing['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.lg};
  }
`;

const DetailsClose = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.backgroundAlt};
  color: ${({ theme }) => theme.colors.navy};
  font-size: 1.1rem;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.softOrange};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.secondary};
    outline-offset: 2px;
  }
`;

const DetailsTitle = styled.h3`
  margin: ${({ theme }) => theme.spacing.md} 2.5rem ${({ theme }) => theme.spacing.sm} 0;
`;

const CategoryBadge = styled.span`
  background: #C7530A;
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
            <WorkGalleryCard key={trabajo.id} trabajo={trabajo} index={index} />
          ))}
        </WorkGrid>
      </div>
    </WorkContainer>
  );
};

const WorkGalleryCard = ({ trabajo, index }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [failedImage, setFailedImage] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const dialogRef = useRef(null);
  const images = trabajo.imagenes;
  const hasCarousel = images.length > 1;
  const currentImage = images[activeImage];
  const currentImageFailed = failedImage === currentImage;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDetailsOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDetailsOpen && dialog.open) {
      dialog.close();
    }
  }, [isDetailsOpen]);

  const moveImage = (direction) => {
    setActiveImage((currentImage) => (
      (currentImage + direction + images.length) % images.length
    ));
  };

  return (
    <>
      <WorkCard
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
      >
        <WorkImage
          role={hasCarousel ? 'group' : undefined}
          aria-label={hasCarousel ? `Galería de ${trabajo.titulo}` : undefined}
          aria-roledescription={hasCarousel ? 'carrusel' : undefined}
        >
          <div className="image-placeholder" aria-hidden="true">
            <FaHandsHelping />
          </div>
          {currentImageFailed ? (
            <ImageFallback role="status">
              <FaHandsHelping aria-hidden="true" />
              <span>No se pudo cargar esta foto.</span>
            </ImageFallback>
          ) : (
            <img
              key={currentImage}
              src={currentImage}
              alt={`${trabajo.titulo}${hasCarousel ? `, foto ${activeImage + 1} de ${images.length}` : ''}`}
              onError={() => setFailedImage(currentImage)}
            />
          )}
          {hasCarousel && (
            <>
              <CarouselButton
                type="button"
                $direction="previous"
                aria-label={`Foto anterior de ${trabajo.titulo}`}
                onClick={() => moveImage(-1)}
              >
                <FaChevronLeft aria-hidden="true" />
              </CarouselButton>
              <CarouselButton
                type="button"
                $direction="next"
                aria-label={`Foto siguiente de ${trabajo.titulo}`}
                onClick={() => moveImage(1)}
              >
                <FaChevronRight aria-hidden="true" />
              </CarouselButton>
              <CarouselCount aria-live="polite">
                {activeImage + 1} / {images.length}
              </CarouselCount>
            </>
          )}
        </WorkImage>
        <WorkContent>
          <CategoryBadge>{trabajo.categoria}</CategoryBadge>
          <WorkTitle>{trabajo.titulo}</WorkTitle>
          <WorkDescription>{trabajo.descripcion}</WorkDescription>
          {trabajo.fecha && (
            <WorkMeta>
              <span>
                <FaCalendar />
                {trabajo.fecha}
              </span>
            </WorkMeta>
          )}
          <ViewButton type="button" onClick={() => setIsDetailsOpen(true)}>
            <FaEye aria-hidden="true" />
            Ver
          </ViewButton>
        </WorkContent>
      </WorkCard>
      <DetailsDialog
        ref={dialogRef}
        aria-labelledby={`work-title-${trabajo.id}`}
        onCancel={(event) => {
          event.preventDefault();
          setIsDetailsOpen(false);
        }}
        onClose={() => setIsDetailsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsDetailsOpen(false);
        }}
      >
        <DetailsLayout>
          <DetailsVisual
            role={hasCarousel ? 'group' : undefined}
            aria-label={hasCarousel ? `Galería de ${trabajo.titulo}` : undefined}
            aria-roledescription={hasCarousel ? 'carrusel' : undefined}
          >
            {currentImageFailed ? (
              <ImageFallback role="status">
                <FaHandsHelping aria-hidden="true" />
                <span>No se pudo cargar esta foto.</span>
              </ImageFallback>
            ) : (
              <img
                key={currentImage}
                src={currentImage}
                alt={`${trabajo.titulo}${hasCarousel ? `, foto ${activeImage + 1} de ${images.length}` : ''}`}
                onError={() => setFailedImage(currentImage)}
              />
            )}
            {hasCarousel && (
              <>
                <CarouselButton
                  type="button"
                  $direction="previous"
                  aria-label={`Foto anterior de ${trabajo.titulo}`}
                  onClick={() => moveImage(-1)}
                >
                  <FaChevronLeft aria-hidden="true" />
                </CarouselButton>
                <CarouselButton
                  type="button"
                  $direction="next"
                  aria-label={`Foto siguiente de ${trabajo.titulo}`}
                  onClick={() => moveImage(1)}
                >
                  <FaChevronRight aria-hidden="true" />
                </CarouselButton>
                <CarouselCount aria-live="polite">
                  {activeImage + 1} / {images.length}
                </CarouselCount>
              </>
            )}
          </DetailsVisual>
          <DetailsContent>
            <DetailsClose
              type="button"
              aria-label={`Cerrar detalles de ${trabajo.titulo}`}
              onClick={() => setIsDetailsOpen(false)}
            >
              <FaTimes aria-hidden="true" />
            </DetailsClose>
            <CategoryBadge>{trabajo.categoria}</CategoryBadge>
            <DetailsTitle id={`work-title-${trabajo.id}`}>{trabajo.titulo}</DetailsTitle>
            <WorkDescription>{trabajo.descripcion}</WorkDescription>
            {trabajo.fecha && (
              <WorkMeta>
                <span>
                  <FaCalendar />
                  {trabajo.fecha}
                </span>
              </WorkMeta>
            )}
          </DetailsContent>
        </DetailsLayout>
      </DetailsDialog>
    </>
  );
};

export default WorkSection;
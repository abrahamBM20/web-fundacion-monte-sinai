import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { fundacionInfo } from '../../data';
import Button from '../common/Button';
import Card from '../common/Card';
import SectionDivider from '../common/SectionDivider';

const ContactContainer = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: #FFEAD7;
  color: ${({ theme }) => theme.colors.dark};

  > .container {
    position: relative;
    z-index: 2;
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
  gap: 3rem;
  margin-top: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 1px solid #E5E7EB;

  h3 {
    color: ${({ theme }) => theme.colors.primary};
  }
  
  p {
    color: ${({ theme }) => theme.colors.darkGray};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.lg};
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin: ${({ theme }) => theme.spacing.md} 0;
  
  svg {
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 1.25rem;
    min-width: 25px;
  }
  
  a, span {
    color: ${({ theme }) => theme.colors.darkGray};
    transition: color ${({ theme }) => theme.transitions.fast};
  }
  
  a:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SocialMediaGrid = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: ${({ theme }) => theme.spacing.lg};
  
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    background: ${({ theme }) => theme.colors.secondaryDark};
    border-radius: ${({ theme }) => theme.borderRadius.full};
    color: ${({ theme }) => theme.colors.white};
    font-size: 1.5rem;
    transition: all ${({ theme }) => theme.transitions.fast};
    
    &:hover {
      background: ${({ theme }) => theme.colors.secondaryDark};
      color: ${({ theme }) => theme.colors.white};
      transform: translateY(-5px);
    }
  }
`;

const ContactForm = styled(Card)`
  background: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xl};
  border: 1px solid #E5E7EB;
  height: 100%;
  
  h3 {
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Label = styled.label`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.dark};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #D1D5DB;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.fonts.primary};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(46, 66, 250, 0.12);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #D1D5DB;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.fonts.primary};
  min-height: 120px;
  resize: vertical;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(46, 66, 250, 0.12);
  }
`;

const SuccessMessage = styled(motion.div)`
  background: ${({ theme }) => theme.colors.success};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const ContactSection = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el correo
    console.log('Formulario enviado:', formData);
    setIsSubmitted(true);
    
    // Resetear el formulario después de un tiempo
    setTimeout(() => {
      setFormData({ nombre: '', email: '', mensaje: '' });
      setIsSubmitted(false);
    }, 5000);
  };
  
  return (
    <ContactContainer id="contacto">
      <SectionDivider position="top" />
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Contáctanos
        </motion.h2>
        
        <motion.p
          style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          ¿Quieres colaborar con nosotros, ser voluntario o necesitas ayuda? Escríbenos y te responderemos con amor.
        </motion.p>
        
        <ContactGrid>
          <ContactInfo>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Información de Contacto</h3>
              <ContactItem>
                <FaEnvelope />
                <a href={`mailto:${fundacionInfo.contacto.email}`}>
                  {fundacionInfo.contacto.email}
                </a>
              </ContactItem>
              <ContactItem>
                <FaPhone />
                <a href={`tel:${fundacionInfo.contacto.telefono}`}>
                  {fundacionInfo.contacto.telefonoDisplay}
                </a>
              </ContactItem>
              <ContactItem>
                <FaMapMarkerAlt />
                <span>{fundacionInfo.contacto.direccion}</span>
              </ContactItem>
              
              <h3 style={{ marginTop: '2rem' }}>Síguenos en Redes Sociales</h3>
              <SocialMediaGrid>
                <a href={fundacionInfo.contacto.facebook} target="_blank" rel="noopener noreferrer">
                  <FaFacebook />
                </a>
                <a href={fundacionInfo.contacto.instagram} target="_blank" rel="noopener noreferrer">
                  <FaInstagram />
                </a>
                <a href={fundacionInfo.contacto.youtube} target="_blank" rel="noopener noreferrer">
                  <FaYoutube />
                </a>
              </SocialMediaGrid>
            </motion.div>
          </ContactInfo>
          
          <ContactForm
            as={motion.div}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Envíanos un Mensaje</h3>
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre completo"
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="tu@email.com"
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="mensaje">Mensaje</Label>
                <TextArea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="¿Cómo podemos ayudarte?"
                />
              </FormGroup>
              
              <Button type="submit" variant="secondary" size="large" style={{ width: '100%' }}>
                Enviar Mensaje
              </Button>
              
              {isSubmitted && (
                <SuccessMessage
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ¡Gracias! Tu mensaje ha sido enviado. Te contactaremos pronto.
                </SuccessMessage>
              )}
            </form>
          </ContactForm>
        </ContactGrid>
      </div>
    </ContactContainer>
  );
};

export default ContactSection;
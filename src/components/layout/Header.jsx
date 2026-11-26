import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FaEllipsisV, FaTimes } from 'react-icons/fa';
import { fundacionInfo } from '../../data';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1100;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  box-shadow: ${({ scrolled }) => 
    scrolled ? '0 4px 18px rgba(17, 26, 58, 0.08)' : 'none'
  };
  transition: all ${({ theme }) => theme.transitions.normal};
  padding: ${({ scrolled }) => scrolled ? '10px 0' : '20px 0'};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 12px 0;
  }
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

const Logo = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 10px;
  
  img {
    height: 56px;
    width: auto;
  }
  
  span {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.primary};
    font-size: 1.25rem;
    font-weight: 700;
    
    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      font-size: 1rem;
    }
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 76px;
    left: 1rem;
    right: 1rem;
    background: rgba(10, 16, 40, 0.97);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 0 0 24px 24px;
    padding: 2rem 1.25rem 1.5rem;
    gap: 0.5rem;
    justify-content: flex-start;
    z-index: 1000;
    opacity: ${({ isOpen }) => isOpen ? 1 : 0};
    visibility: ${({ isOpen }) => isOpen ? 'visible' : 'hidden'};
    pointer-events: ${({ isOpen }) => isOpen ? 'auto' : 'none'};
    transform: ${({ isOpen }) => isOpen ? 'translateY(0)' : 'translateY(-14px)'};
    box-shadow: 0 20px 45px rgba(10, 16, 40, 0.28);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    transition: opacity 0.25s ease, visibility 0.25s ease, transform 0.25s ease;

    &::before {
      content: '';
      position: absolute;
      top: -1px;
      left: 1.25rem;
      right: 1.25rem;
      height: 3px;
      border-radius: 0 0 4px 4px;
      background: ${({ theme }) => theme.colors.secondary};
    }
  }
`;

const menuItemReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const NavLink = styled.a`
  color: ${({ theme, mobile }) => 
    mobile ? theme.colors.white : theme.colors.primary
  };
  font-weight: 500;
  position: relative;
  font-size: ${({ mobile }) => mobile ? '1.5rem' : '1rem'};
  transition: color ${({ theme }) => theme.transitions.fast};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: block;
    width: 100%;
    padding: 0.85rem 1rem;
    border-radius: 12px;
    color: ${({ theme }) => theme.colors.white};
    font-size: 1.05rem;
    letter-spacing: 0.01em;

    animation: ${menuItemReveal} 0.35s ease both;

    &:hover {
      background: rgba(249, 130, 31, 0.16);
      color: ${({ theme }) => theme.colors.secondary};
    }
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.secondary};
    transition: width ${({ theme }) => theme.transitions.fast};
  }
  
  &:hover {
    color: ${({ theme, mobile }) => 
      mobile ? theme.colors.secondary : theme.colors.secondary
    };
    
    &::after {
      width: 100%;
    }
  }
`;

const NavCta = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.15rem;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  font-weight: 700;

  &::after {
    display: none;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.secondaryDark};
    color: ${({ theme }) => theme.colors.white};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    width: 100%;
    margin-top: 0.5rem;
  }
`;

const MenuButton = styled.button`
  display: none;
  background: ${({ isOpen, theme }) => isOpen ? theme.colors.secondary : 'rgba(46, 66, 250, 0.1)'};
  border: 1px solid ${({ isOpen, theme }) => isOpen ? theme.colors.secondary : 'rgba(46, 66, 250, 0.2)'};
  font-size: 1.5rem;
  color: ${({ isOpen, theme }) => isOpen ? theme.colors.white : theme.colors.primary};
  cursor: pointer;
  position: relative;
  z-index: 1200;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  box-shadow: ${({ isOpen }) => isOpen ? '0 8px 20px rgba(249, 130, 31, 0.3)' : 'none'};
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;

  svg {
    transition: transform 0.3s ease;
    transform: ${({ isOpen }) => isOpen ? 'rotate(90deg)' : 'rotate(0deg)'};
  }

  &:hover {
    transform: translateY(-2px);
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
  }
`;

const NavItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Quiénes Somos', href: '#quienes-somos' },
  { label: 'Nuestro Trabajo', href: '#trabajo' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  
  const handleNavClick = () => {
    setIsOpen(false);
  };
  
  return (
    <HeaderContainer scrolled={scrolled}>
      <Nav>
        <Logo
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src="/logo.png" alt={fundacionInfo.nombre} />
          <span>Monte Sinaí</span>
        </Logo>
        
        <NavLinks isOpen={isOpen}>
          {NavItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.label === 'Contacto' ? (
                <NavCta
                  href={item.href}
                  mobile={isOpen}
                  onClick={handleNavClick}
                >
                  Colaborar
                </NavCta>
              ) : (
                <NavLink 
                  href={item.href} 
                  mobile={isOpen}
                  onClick={handleNavClick}
                >
                  {item.label}
                </NavLink>
              )}
            </motion.div>
          ))}
        </NavLinks>
        
        <MenuButton
          type="button"
          isOpen={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaEllipsisV />}
        </MenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
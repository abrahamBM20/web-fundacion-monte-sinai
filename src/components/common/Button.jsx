import styled from 'styled-components';
import { motion } from 'framer-motion';

const StyledButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ size }) => 
    size === 'small' ? '8px 16px' : 
    size === 'large' ? '16px 32px' : 
    '12px 24px'};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ size }) => 
    size === 'small' ? '0.875rem' : 
    size === 'large' ? '1.125rem' : 
    '1rem'};
  font-weight: 600;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: none;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  background-color: ${({ variant, theme }) => {
    switch(variant) {
      case 'secondary':
        return theme.colors.secondary;
      case 'outline':
      case 'outline-light':
        return 'transparent';
      default:
        return theme.colors.primary;
    }
  }};
  
  color: ${({ variant, theme }) => {
    switch(variant) {
      case 'outline':
        return theme.colors.primary;
      case 'outline-light':
        return theme.colors.white;
      default:
        return theme.colors.white;
    }
  }};
  
  border: ${({ variant, theme }) => 
    variant === 'outline'
      ? `2px solid ${theme.colors.primary}`
      : variant === 'outline-light'
        ? `2px solid ${theme.colors.white}`
        : 'none'
  };
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
    
    background-color: ${({ variant, theme }) => {
      switch(variant) {
        case 'secondary':
          return theme.colors.secondaryDark;
        case 'outline':
          return theme.colors.primary;
        case 'outline-light':
          return theme.colors.white;
        default:
          return theme.colors.primaryLight;
      }
    }};
    
    color: ${({ variant, theme }) => 
      variant === 'outline-light' ? theme.colors.primary : theme.colors.white
    };
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Button = ({ children, variant = 'primary', size = 'medium', ...props }) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
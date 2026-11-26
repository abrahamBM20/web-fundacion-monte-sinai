import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* ==========================================
     RESET Y ESTILOS BASE
  ========================================== */

  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    background: ${({ theme }) => theme.gradients.background};
    color: ${({ theme }) => theme.colors.dark};
    line-height: 1.7;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* ==========================================
     TIPOGRAFÍA
  ========================================== */

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.dark};
    line-height: 1.15;
    font-weight: 700;
    letter-spacing: -0.025em;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }

  h1 {
    font-size: ${({ theme }) => theme.fontSizes['6xl']};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      font-size: ${({ theme }) => theme.fontSizes['4xl']};
    }
  }

  h2 {
    font-size: ${({ theme }) => theme.fontSizes['4xl']};
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.xl};

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      font-size: ${({ theme }) => theme.fontSizes['3xl']};
    }
  }

  h3 {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }

  p {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.darkGray};
  }

  strong {
    color: ${({ theme }) => theme.colors.dark};
    font-weight: 700;
  }

  /* ==========================================
     ENLACES
  ========================================== */

  a {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.primary};
    transition: all ${({ theme }) => theme.transitions.fast};

    &:hover {
      color: ${({ theme }) => theme.colors.primaryDark};
    }
  }

  /* ==========================================
     IMÁGENES
  ========================================== */

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* ==========================================
     ICONOS
  ========================================== */

  svg {
    color: inherit;
    flex-shrink: 0;
  }

  .icon-white {
    color: ${({ theme }) => theme.colors.iconWhite};
  }

  .icon-dark {
    color: ${({ theme }) => theme.colors.iconDark};
  }

  /* ==========================================
     CONTENEDOR
  ========================================== */

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.spacing.xl};

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      padding: 0 ${({ theme }) => theme.spacing.md};
    }
  }

  /* ==========================================
     SECCIONES
  ========================================== */

  section {
    padding: ${({ theme }) => theme.spacing['4xl']} 0;

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      padding: ${({ theme }) => theme.spacing['3xl']} 0;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      padding: ${({ theme }) => theme.spacing['2xl']} 0;
    }
  }

  /* ==========================================
     SCROLLBAR
  ========================================== */

  ::-webkit-scrollbar {
    width: 9px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgroundAlt};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.borderRadius.full};

    &:hover {
      background: ${({ theme }) => theme.colors.primaryDark};
    }
  }

  /* ==========================================
     SELECCIÓN
  ========================================== */

  ::selection {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  /* ==========================================
     UTILIDADES DE TEXTO
  ========================================== */

  .text-center {
    text-align: center;
  }

  .text-primary {
    color: ${({ theme }) => theme.colors.primary};
  }

  .text-secondary {
    color: ${({ theme }) => theme.colors.secondary};
  }

  .text-accent {
    color: ${({ theme }) => theme.colors.accent};
  }

  .text-white {
    color: ${({ theme }) => theme.colors.white};
  }

  /* ==========================================
     FONDOS
  ========================================== */

  .bg-primary {
    background: ${({ theme }) => theme.gradients.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  .bg-blue {
    background: ${({ theme }) => theme.gradients.blue};
    color: ${({ theme }) => theme.colors.white};
  }

  .bg-dark {
    background: ${({ theme }) => theme.gradients.blueDark};
    color: ${({ theme }) => theme.colors.white};
  }

  /* ==========================================
     TÍTULOS DE SECCIÓN
  ========================================== */

  .section-title {
    position: relative;
    display: inline-block;
    margin-bottom: ${({ theme }) => theme.spacing.xl};
    color: ${({ theme }) => theme.colors.dark};
  }

  .section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 65px;
    height: 3px;
    background: ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.borderRadius.full};
  }

  /* ==========================================
     TEXTO CON DEGRADADO
     
     SOLO PARA FRASES MUY PUNTUALES.
     NO USAR EN PÁRRAFOS.
  ========================================== */

  .gradient-text {
    background: ${({ theme }) => theme.gradients.brand};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ==========================================
     ELEMENTOS SOBRE FONDOS AZULES
  ========================================== */

  .white-border {
    border: 1px solid ${({ theme }) => theme.colors.borderWhite};
  }

  .white-border-strong {
    border: 2px solid rgba(255, 255, 255, 0.75);
  }

  /* ==========================================
     SUPERFICIE GLASS
  ========================================== */

  .glass {
    background: rgba(255, 255, 255, 0.90);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid ${({ theme }) => theme.colors.borderLight};
  }

  /* ==========================================
     CARDS
  ========================================== */

  .card {
    background: ${({ theme }) => theme.colors.white};
    border: 1px solid ${({ theme }) => theme.colors.border};
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
  }

  /* ==========================================
     ICONOS SOBRE COLOR
  ========================================== */

  .icon-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.iconWhite};
    background: ${({ theme }) => theme.gradients.blue};
    border-radius: ${({ theme }) => theme.borderRadius.md};
  }

  /* ==========================================
     BOTÓN / ELEMENTO AZUL
  ========================================== */

  .blue-surface {
    color: ${({ theme }) => theme.colors.white};
    background: ${({ theme }) => theme.gradients.blue};
    border: 1px solid ${({ theme }) => theme.colors.borderWhite};
  }

  /* ==========================================
     ELEMENTO DESTACADO
  ========================================== */

  .highlight {
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.backgroundAlt};
    transition: all ${({ theme }) => theme.transitions.normal};
  }

  .highlight:hover {
    border-color: rgba(46, 66, 250, 0.25);
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-2px);
  }
`;

export default GlobalStyles;
export const theme = {
  colors: {
    // ==========================================
    // IDENTIDAD PRINCIPAL
    // ==========================================
    primary: '#2E42FA',
    primaryLight: '#5364FF',
    primaryDark: '#1726B8',

    // Azul ejecutivo para fondos profundos
    navy: '#111A3A',
    navyLight: '#1C2854',
    navyDark: '#0A1028',

    // ==========================================
    // COLOR SECUNDARIO
    // ==========================================
    secondary: '#F9821F',
    secondaryLight: '#FFA45C',
    secondaryDark: '#D9680E',

    // ==========================================
    // ACENTO VERDE
    // ==========================================
    accent: '#35A312',
    accentLight: '#EAF6E6',
    accentDark: '#267A0C',

    // ==========================================
    // FONDOS
    // ==========================================
    background: '#FFFFFF',
    backgroundAlt: '#F7F8FC',
    backgroundBlue: '#F1F4FF',
    backgroundDark: '#111A3A',

    // ==========================================
    // TEXTOS
    // ==========================================
    dark: '#111318',
    darkGray: '#30343B',
    gray: '#69707D',
    lightGray: '#D9DDE5',
    white: '#FFFFFF',

    // ==========================================
    // BORDES
    // ==========================================
    border: '#E4E7EC',
    borderLight: '#EEF0F4',
    borderWhite: 'rgba(255, 255, 255, 0.45)',

    // ==========================================
    // COLORES SEMÁNTICOS
    // ==========================================
    success: '#35A312',
    warning: '#D99A00',
    error: '#D64545',
    info: '#2E42FA',

    // ==========================================
    // COLORES ORIGINALES DEL LOGO
    // Solo para elementos gráficos
    // ==========================================
    logoBlue: '#2E42FA',
    logoOrange: '#F9821F',
    logoGreen: '#35A312',
    logoRed: '#F75659',
    logoYellow: '#F5B51B',

    // ==========================================
    // ICONOS
    // ==========================================
    iconWhite: '#FFFFFF',
    iconDark: '#111318',
    iconMuted: '#69707D',

    // ==========================================
    // FONDOS SUAVES
    // ==========================================
    softBlue: '#EEF0FF',
    softOrange: '#FFF3E8',
    softGreen: '#EDF7E9',
    softRed: '#FFF0F1',
    softYellow: '#FFF8E5',
  },

  fonts: {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    heading: "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    secondary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '4rem',
  },

  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },

  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
  },

  shadows: {
    sm: '0 1px 3px rgba(17, 19, 24, 0.06)',
    md: '0 4px 10px rgba(17, 19, 24, 0.08)',
    lg: '0 10px 30px rgba(17, 19, 24, 0.10)',
    xl: '0 20px 50px rgba(17, 19, 24, 0.14)',
    glow: '0 0 35px rgba(46, 66, 250, 0.22)',
    whiteGlow: '0 0 25px rgba(255, 255, 255, 0.18)',
  },

  transitions: {
    fast: '0.2s ease',
    normal: '0.3s ease',
    slow: '0.5s ease',
  },

  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '20px',
    full: '9999px',
  },

  gradients: {
    // ==========================================
    // AZULES
    // ==========================================
    primary: 'linear-gradient(135deg, #1726B8 0%, #2E42FA 100%)',

    blue: 'linear-gradient(135deg, #2E42FA 0%, #5364FF 100%)',

    blueDark: 'linear-gradient(135deg, #0A1028 0%, #1726B8 100%)',

    // ==========================================
    // HERO EJECUTIVO
    // ==========================================
    hero: 'linear-gradient(135deg, #0A1028 0%, #111A3A 45%, #2E42FA 100%)',

    heroSoft: 'linear-gradient(135deg, #111A3A 0%, #2E42FA 100%)',

    // ==========================================
    // ACCIONES
    // ==========================================
    secondary: 'linear-gradient(135deg, #F9821F 0%, #D9680E 100%)',

    // ==========================================
    // VERDE
    // ==========================================
    green: 'linear-gradient(135deg, #35A312 0%, #267A0C 100%)',

    // ==========================================
    // FONDOS CLAROS
    // ==========================================
    background: 'linear-gradient(135deg, #FFFFFF 0%, #F7F8FC 55%, #EEF1FF 100%)',

    backgroundBlue: 'linear-gradient(135deg, #F7F8FC 0%, #EEF1FF 100%)',

    // ==========================================
    // DEGRADADO DE MARCA
    // SOLO PARA ELEMENTOS GRÁFICOS
    // ==========================================
    brand: 'linear-gradient(135deg, #2E42FA 0%, #5364FF 100%)',
  }
};
// client/src/styles/theme.js
export const theme = {
  colors: {
    // Nature palette
    moss: '#2D5016',
    mossLight: '#4A7A2B',
    mossDark: '#1A3008',
    forest: '#1B4332',
    forestLight: '#2D6A4F',
    sage: '#8FA68E',
    sageLight: '#B7C9B6',
    sageMuted: '#A3B8A2',

    // Earth tones
    bark: '#3E2723',
    barkLight: '#5D4037',
    clay: '#8D6E63',
    sand: '#D7CCC8',
    sandLight: '#EFEBE9',
    stone: '#78909C',

    // Warm accents
    amber: '#FF8F00',
    amberLight: '#FFB300',
    gold: '#C6993F',
    goldLight: '#D4AF57',
    copper: '#BF6530',

    // Canvas & Paper
    parchment: '#FAF5E8',
    cream: '#FFF8EE',
    linen: '#F5F0E6',
    ivory: '#FFFFF0',
    paper: '#F8F4EC',

    // Functional
    background: '#FAF5E8',
    backgroundDark: '#1A1A1A',
    text: '#2C1810',
    textLight: '#5D4037',
    textMuted: '#8D7B6E',
    white: '#FFFFFF',
    black: '#0A0A0A',
    error: '#C62828',
    success: '#2E7D32',
    warning: '#F57F17',
  },

  fonts: {
    heading: "'Playfair Display', Georgia, 'Times New Roman', serif",
    body: "'Lora', 'Palatino Linotype', 'Book Antiqua', serif",
    ui: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    md: '1.125rem',
    lg: '1.25rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem',
    '4xl': '3rem',
    '5xl': '3.75rem',
    '6xl': '4.5rem',
    '7xl': '6rem',
    hero: 'clamp(3rem, 8vw, 8rem)',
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
    '5xl': '8rem',
  },

  radii: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '20px',
    full: '9999px',
  },

  shadows: {
    sm: '0 1px 3px rgba(44, 24, 16, 0.1)',
    md: '0 4px 12px rgba(44, 24, 16, 0.12)',
    lg: '0 8px 30px rgba(44, 24, 16, 0.15)',
    xl: '0 20px 60px rgba(44, 24, 16, 0.2)',
    inner: 'inset 0 2px 4px rgba(44, 24, 16, 0.06)',
    glow: '0 0 40px rgba(198, 153, 63, 0.3)',
  },

  transitions: {
    fast: '0.15s ease',
    normal: '0.3s ease',
    slow: '0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    spring: '0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

export default theme;
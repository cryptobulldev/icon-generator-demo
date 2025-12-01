/**
 * Theme constants for consistent styling across the application
 * Following DRY principle - single source of truth for design tokens
 */

export const colors = {
  // Primary colors
  primary: {
    main: '#667eea',
    dark: '#764ba2',
    light: '#f093fb',
  },
  // Neutral colors
  neutral: {
    white: '#ffffff',
    gray50: '#f7fafc',
    gray100: '#edf2f7',
    gray200: '#e2e8f0',
    gray300: '#cbd5e0',
    gray400: '#a0aec0',
    gray500: '#718096',
    gray600: '#4a5568',
    gray700: '#2d3748',
    gray800: '#1a202c',
    gray900: '#171923',
  },
  // Semantic colors
  error: {
    main: '#e53e3e',
    light: '#fed7d7',
    dark: '#c53030',
  },
  success: {
    main: '#48bb78',
    light: '#c6f6d5',
    dark: '#2f855a',
  },
  // Background gradients
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    primaryAnimated: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    background:
      'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 25%, #e0c3fc 50%, #c3cfe2 75%, #f5f7fa 100%)',
  },
  // Glassmorphism
  glass: {
    light: 'rgba(255, 255, 255, 0.25)',
    medium: 'rgba(255, 255, 255, 0.35)',
    dark: 'rgba(255, 255, 255, 0.4)',
    border: 'rgba(255, 255, 255, 0.4)',
  },
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
  '6xl': '60px',
} as const;

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  full: '50%',
} as const;

export const shadows = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.05)',
  md: '0 4px 12px rgba(0, 0, 0, 0.1)',
  lg: '0 8px 25px rgba(0, 0, 0, 0.15)',
  xl: '0 20px 60px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 70px rgba(0, 0, 0, 0.15)',
  primary: '0 4px 15px rgba(102, 126, 234, 0.3)',
  primaryHover: '0 8px 25px rgba(102, 126, 234, 0.4)',
} as const;

export const typography = {
  fontFamily: {
    sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    mono: "'Monaco', 'Menlo', monospace",
  },
  fontSize: {
    xs: '12px',
    sm: '13px',
    base: '14px',
    md: '15px',
    lg: '16px',
    xl: '18px',
    '2xl': '20px',
    '3xl': '32px',
    '4xl': '36px',
    '5xl': '42px',
    '6xl': '48px',
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
} as const;

export const transitions = {
  fast: '0.2s ease',
  normal: '0.3s ease',
  slow: '0.5s ease',
  cubic: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

export const zIndex = {
  background: -1,
  base: 0,
  content: 1,
  overlay: 10,
  modal: 20,
  tooltip: 30,
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

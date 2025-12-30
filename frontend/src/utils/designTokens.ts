// Design tokens for the advanced UI system
// Based on VS Code / Linear / Figma design principles

export const designTokens = {
  // Color Palette
  colors: {
    background: '#0A0F1F',      // Deep blue/black
    surface: '#111827',          // Dark gray
    surfaceHover: '#1F2937',     // Lighter surface
    surfaceActive: '#374151',    // Active surface
    
    // Primary Accent
    primary: '#6366F1',          // Indigo
    primaryLight: '#818CF8',     // Light indigo
    primaryDark: '#4F46E5',      // Dark indigo
    
    // Secondary Accent
    secondary: '#8B5CF6',        // Purple
    
    // Status Colors
    success: '#10B981',          // Soft green
    warning: '#F59E0B',          // Amber
    error: '#EF4444',            // Muted red
    
    // Text
    textPrimary: '#F3F4F6',      // Light gray
    textSecondary: '#9CA3AF',    // Medium gray
    textTertiary: '#6B7280',     // Dark gray
    
    // Borders
    border: '#1F2937',
    borderHover: '#374151',
  },

  // Spacing (4px baseline)
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
  },

  // Layout Dimensions
  layout: {
    commandBar: '52px',
    leftRail: '72px',
    leftRailExpanded: '240px',
    statusStrip: '28px',
    rightPanel: '320px',
  },

  // Transitions & Motion
  motion: {
    fast: '120ms',          // Nav expand, hover states
    normal: '200ms',        // Page transitions, element moves
    slow: '300ms',          // Chart animations, entrance
    verySlow: '500ms',      // Complex animations
  },

  // Easing Functions
  easing: {
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },

  // Shadow/Depth System (brightness-based, no heavy shadows)
  elevation: {
    base: 'none',
    raised: 'box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12)',
    floated: 'box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1)',
    modal: 'box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15)',
  },

  // Typography
  typography: {
    xs: '11px',
    sm: '13px',
    base: '14px',
    lg: '16px',
    xl: '18px',
    xxl: '24px',
    xxxl: '32px',
  },

  // Font Weights
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // Border Radius
  radius: {
    none: '0',
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    full: '9999px',
  },

  // Z-index System
  zIndex: {
    base: 0,
    dropdown: 100,
    modal: 500,
    toast: 1000,
    tooltip: 1100,
    overlay: 2000,
  },
};

// Tailwind-compatible helper
export const createMotionStyle = (duration: keyof typeof designTokens.motion, easing: keyof typeof designTokens.easing) => {
  return `transition: all ${designTokens.motion[duration]} ${designTokens.easing[easing]}`;
};

export default designTokens;

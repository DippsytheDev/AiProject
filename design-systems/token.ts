/**
 * GrifosAI Design System Tokens
 *
 * Complete design token definitions extracted from Figma design.
 * These tokens form the foundation of the design system.
 */

// ============================================================================
// COLOR PALETTE
// ============================================================================

export const colors = {
  // Primary Colors - Gradient System
  primary: {
    gradient: {
      start: "#54C2EC", // Light blue/cyan
      end: "#8D49F9", // Vibrant purple
    },
    blue: "#4A90E2",
    purple: "#8A2BE2",
  },

  // Secondary/Accent Colors
  // (Status colors serve as accents in this design)

  // Neutral Colors
  neutral: {
    white: "#FFFFFF",
    background: {
      default: "#FFFFFF", // Main content areas, cards
      page: "#1E1E1E", // Global background behind UI frames
      sidebar: "#FFFFFF", // Sidebar background
      input: "#F5F5F5", // Input field backgrounds (especially textareas)
      hover: "#F9F9F9", // Hover states on list items/cards
    },
    border: {
      light: "#E0E0E0", // Input borders, inactive chip borders, subtle card borders
      default: "#CCCCCC",
    },
  },

  // Status Colors
  status: {
    success: "#4CAF50", // Green - "Online" status
    error: "#F44336", // Red - "Offline" status
    warning: "#FF9800", // Orange - Warning states (if needed)
    info: "#2196F3", // Blue - Info states (if needed)
  },

  // Text Colors
  text: {
    heading: "#000000", // Main titles and prominent headings
    primary: "#333333", // Standard body text, labels
    secondary: "#666666", // Descriptions, less prominent text
    muted: "#999999", // Placeholder text, subtle labels, inactive states
    onPrimary: "#FFFFFF", // Text on gradient buttons and active sidebar items
    onGradient: "#FFFFFF", // Text on gradient backgrounds
  },
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  // Font Family
  fontFamily: {
    sans: [
      "Inter",
      "Roboto",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "sans-serif",
    ],
    // All text appears to use the same sans-serif font family
  },

  // Font Sizes
  fontSize: {
    xs: "12px", // Smallest labels, status text (e.g., "Free Online plan", "Offline")
    sm: "14px", // Descriptions, some labels, sidebar items
    base: "16px", // Body text, input text, button text (e.g., "Get Started")
    lg: "18px", // Card titles (e.g., "Generate Puzzle")
    xl: "20px", // Section headings (e.g., "Quick Actions", "Your Projects")
    "2xl": "24px", // Sub-page titles (e.g., "Create Puzzle", "Welcome Back")
    "3xl": "30px", // Largest titles (e.g., "GrifosAI" in profile banner)
  },

  // Font Weights
  fontWeight: {
    normal: 400, // Body text, descriptions
    medium: 500, // Button text, some labels
    semibold: 600, // Subheadings, active navigation
    bold: 700, // Main headings, page titles
  },

  // Line Heights
  lineHeight: {
    tight: 1.2, // Headings
    normal: 1.5, // Body text
    relaxed: 1.75, // Descriptions
  },
} as const;

// ============================================================================
// SPACING SYSTEM
// ============================================================================

export const spacing = {
  // Base unit: 4px
  0: "0px",
  1: "4px", // Very small gaps (e.g., between icon and text in some buttons)
  2: "8px", // Small padding (e.g., inside chip buttons, between closely related items)
  3: "12px", // Standard padding within inputs
  4: "16px", // Default padding for card content, vertical spacing between form elements
  5: "20px",
  6: "24px", // Padding for major sections, between cards and headings
  8: "32px", // Larger vertical separation between major UI blocks
  10: "40px",
  12: "48px", // Page-level horizontal and vertical padding
  16: "64px",
  20: "80px",
} as const;

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const borderRadius = {
  none: "0px",
  sm: "4px", // Subtle elements (not very prominent)
  md: "8px", // Most common: inputs, buttons, chip buttons, smaller cards
  lg: "12px", // Larger cards and containers (e.g., Quick Action cards)
  xl: "16px",
  full: "9999px", // Avatars, pill-shaped elements
} as const;

// ============================================================================
// BOX SHADOWS
// ============================================================================

export const boxShadow = {
  none: "none",
  sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)", // Subtle shadow on cards
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
} as const;

// ============================================================================
// BREAKPOINTS (Responsive Design)
// ============================================================================

export const breakpoints = {
  sm: "640px", // Mobile-first: small screens
  md: "768px", // Tablet: sidebar appears/disappears, content reorganizes
  lg: "1024px", // Desktop: full sidebar layout
  xl: "1280px", // Large desktop: max width for content
  "2xl": "1536px",
} as const;

// ============================================================================
// Z-INDEX SCALE
// ============================================================================

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// TRANSITIONS
// ============================================================================

export const transitions = {
  duration: {
    fast: "150ms",
    normal: "200ms",
    slow: "300ms",
  },
  easing: {
    default: "cubic-bezier(0.4, 0, 0.2, 1)",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
} as const;

// ============================================================================
// EXPORT ALL TOKENS
// ============================================================================

export const tokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  boxShadow,
  breakpoints,
  zIndex,
  transitions,
} as const;

export default tokens;

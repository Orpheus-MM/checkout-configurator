/**
 * Design Tokens
 *
 * Source: Figma B2C Checkout Vision
 * https://www.figma.com/design/n0PfeC5lkVEalyuviXinWS/-258---260--B2C-BM---Checkout-Vision
 *
 * These tokens extend Salesforce Lightning Design System (SLDS) with
 * custom values from the Figma checkout vision designs.
 *
 * Usage:
 *   import { tokens } from './design-tokens';
 *   <button style={{ backgroundColor: tokens.colors.primary }}>
 */

export const tokens = {
  // Colors - Update these from Figma designs
  colors: {
    // Primary brand colors
    primary: '#FF6B35',           // DEMO: Orange - Replace with Figma color
    primaryHover: '#E55A2B',      // Darker orange on hover
    primaryActive: '#CC4A1F',     // Darkest orange on active

    // Secondary colors
    secondary: '#706E6B',         // SLDS Neutral - Update from Figma
    secondaryHover: '#514F4D',

    // Semantic colors
    success: '#4BCA81',           // SLDS Success Green
    warning: '#FFB75D',           // SLDS Warning Orange
    error: '#EA001E',             // SLDS Error Red
    info: '#0176D3',              // SLDS Info Blue

    // Neutral palette
    neutral: {
      100: '#FFFFFF',             // White
      95: '#F3F3F3',              // Background light gray
      90: '#ECEBEA',              // Border light
      80: '#DDDBDA',              // Border medium
      70: '#C9C7C5',              // Border dark
      60: '#AEACAB',              // Text light
      50: '#706E6B',              // Text medium
      40: '#514F4D',              // Text dark
      10: '#181818',              // Almost black
    },

    // Background colors
    background: {
      canvas: '#FFFFFF',          // Main background
      container: '#F3F3F3',       // Card/container background
      hover: '#F3F3F3',           // Hover state background
      selected: '#E5F3FF',        // Selected state background
    },

    // Border colors
    border: {
      default: '#DDDBDA',         // Default border
      hover: '#AEACAB',           // Hover border
      active: '#0176D3',          // Active/focus border
    },

    // Text colors
    text: {
      primary: '#181818',         // Primary text
      secondary: '#706E6B',       // Secondary text
      weak: '#AEACAB',            // Weak/disabled text
      inverse: '#FFFFFF',         // White text on dark backgrounds
      link: '#0176D3',            // Link text
      linkHover: '#014486',       // Link hover
    }
  },

  // Spacing - Update these from Figma designs
  spacing: {
    xxxSmall: '0.125rem',         // 2px
    xxSmall: '0.25rem',           // 4px
    xSmall: '0.5rem',             // 8px
    small: '1rem',                // 16px - DEMO: Increased padding
    medium: '1.25rem',            // 20px - DEMO: Increased
    large: '2rem',                // 32px - DEMO: Increased
    xLarge: '2.5rem',             // 40px - DEMO: Increased
    xxLarge: '3.5rem',            // 56px - DEMO: Increased
  },

  // Typography - Update these from Figma designs
  typography: {
    fontFamily: {
      base: 'Salesforce Sans, Arial, sans-serif',
      heading: 'Salesforce Sans, Arial, sans-serif',
    },
    fontSize: {
      small: '0.75rem',           // 12px
      medium: '0.875rem',         // 14px
      large: '1rem',              // 16px
      xLarge: '1.125rem',         // 18px
      xxLarge: '1.25rem',         // 20px
      heading: {
        small: '1rem',            // 16px
        medium: '1.25rem',        // 20px
        large: '1.75rem',         // 28px
      }
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    }
  },

  // Shadows - Update these from Figma designs
  shadows: {
    small: '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
    medium: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
    large: '0 4px 8px 0 rgba(0, 0, 0, 0.1)',
    card: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
  },

  // Border Radius - Update these from Figma designs
  borderRadius: {
    none: '0',
    small: '0.125rem',            // 2px
    medium: '0.75rem',            // 12px - DEMO: More rounded
    large: '1rem',                // 16px - DEMO: More rounded
    full: '9999px',               // Pill shape
  },

  // Checkout-specific tokens
  checkout: {
    // Payment Button
    paymentButton: {
      height: {
        small: '2rem',            // 32px
        medium: '2.5rem',         // 40px
        large: '3rem',            // 48px
      },
      padding: {
        horizontal: '1.5rem',     // 24px
      }
    },

    // Order Summary
    orderSummary: {
      backgroundColor: '#F3F3F3',
      borderColor: '#DDDBDA',
      itemHeight: '3.75rem',      // 60px per item
      maxHeight: '25rem',         // 400px max before scroll
    },

    // Trust Badges
    trustBadges: {
      iconSize: {
        small: '1.5rem',          // 24px
        medium: '2rem',           // 32px
        large: '2.5rem',          // 40px
      },
      gap: '1rem',                // 16px between badges
    },

    // Progress Indicator
    progressIndicator: {
      stepSize: '2rem',           // 32px circle
      lineThickness: '2px',
      activeColor: '#0176D3',
      completedColor: '#4BCA81',
      inactiveColor: '#DDDBDA',
    }
  },

  // Responsive Breakpoints
  breakpoints: {
    mobile: '320px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
  },

  // Z-index layers
  zIndex: {
    base: 1,
    dropdown: 1000,
    sticky: 1100,
    modal: 9000,
    toast: 9100,
    tooltip: 9200,
  }
};

/**
 * Helper function to get CSS variable for SLDS tokens
 * Use this for SLDS native tokens that aren't overridden
 */
export function sldsVar(tokenPath) {
  return `var(--slds-${tokenPath})`;
}

/**
 * Example usage in components:
 *
 * import { tokens, sldsVar } from './design-tokens';
 *
 * // Custom tokens
 * <button style={{ backgroundColor: tokens.colors.primary }}>
 *
 * // SLDS tokens
 * <div style={{ padding: sldsVar('c-spacing-medium') }}>
 */

export default tokens;

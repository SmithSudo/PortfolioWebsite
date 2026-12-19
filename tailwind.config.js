/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand / Accent
        'electric-blue': '#0055FF',
        'on-electric-blue': '#FFFFFF',
        'electric-blue-glow': '#3B82F6',
        'electric-blue-soft': '#EBF2FF',
        'on-electric-blue-soft': '#002B80',

        // Light Mode Palette (Primary Editorial Look)
        'light-primary': '#000000',
        'light-on-primary': '#FFFFFF',
        'light-secondary': '#525252',
        'light-on-secondary': '#FFFFFF',
        'light-surface': '#FFFFFF',
        'light-on-surface': '#000000',
        'light-surface-container': '#F5F5F5',
        'light-on-surface-container': '#000000',
        'light-outline': '#E5E5E5',
        'light-outline-strong': '#000000',

        // Dark Mode Palette (Matching System Tokens)
        'dark-primary': '#0055FF',
        'dark-on-primary': '#FFFFFF',
        'dark-secondary': '#A1A1AA',
        'dark-on-secondary': '#09090B',
        'dark-surface': '#09090B',
        'dark-on-surface': '#FFFFFF',
        'dark-surface-container': '#121318',
        'dark-on-surface-container': '#FFFFFF',
        'dark-surface-container-high': '#181A20',
        'dark-on-surface-container-high': '#FFFFFF',
        'dark-outline': '#27272A',
        'dark-outline-glow': '#3B82F6',
      },
      fontFamily: {
        "display-lg": ["JetBrains Mono", "monospace"],
        "display-lg-mobile": ["JetBrains Mono", "monospace"],
        "headline-md": ["JetBrains Mono", "monospace"],
        "label-bold": ["JetBrains Mono", "monospace"],
        "code-sm": ["JetBrains Mono", "monospace"],
        "body-lg": ["Work Sans", "sans-serif"],
        "body-md": ["Work Sans", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }],
        "display-lg-mobile": ["32px", { lineHeight: "1.1", fontWeight: "800" }],
        "headline-md": ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "label-bold": ["14px", { lineHeight: "1.0", fontWeight: "700" }],
        "code-sm": ["13px", { lineHeight: "1.4", fontWeight: "400" }],
      },
      spacing: {
        "base": "4px",
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "48px",
        "gutter": "24px",
        "margin": "32px",
      },
      borderRadius: {
        "none": "0px",
        DEFAULT: "0px",
      }
    },
  },
  plugins: [],
}

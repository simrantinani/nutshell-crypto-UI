/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Fonts
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Fira Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      // Elegant, technical, subtle color palette
      colors: {
        // Surfaces
        surface: '#f4f6fa',         // Very light gray-blue
        'surface-alt': '#fff',      // White for inner cards
        // Node backgrounds and accents
        'node-bg': '#b3cce6', // Tailwind slate-300 – strong contrast but still elegant
        'node-border': '#e1e5eb',   // Soft neutral border
        'node-ring': '#4f5d75',     // Desaturated blue-gray for rings/focus
        'node-text': '#23272f',     // Very dark gray, not pure black
        'node-hover': '#f1f3f7',    // Subtle gray-blue for hover
      'tech-green': '#a8d5bf',
'tech-green-hover': '#96cbb2',
'tech-green-border': '#7fbda0',
'tech-green-text': '#1f3f31',

        // Brand/accents: deep blue & teal, technical, less playful
        primary: '#1e293b',         // Slate-800 (deep tech blue)
        'primary-dark': '#0f172a',  // Slate-900
        accent: '#2563eb',          // Blue-600 for focused/active
        'accent-dark': '#1e40af',   // Blue-800
        // Utility colors
        muted: '#e5e7eb',           // gray-200
        border: '#e1e5eb',          // Consistent with node-border
        // For SVG lines and connections
        'line-default': '#b0b8c1',  // Soft blue-gray for lines
        'line-active': '#2563eb',   // For highlighted/active lines
      },

      // Subtle, technical shadows
      boxShadow: {
        soft: '0 1.5px 8px 0 rgba(30,40,80,0.05)', // very subtle
        md: '0 2px 16px 0 rgba(36,41,47,0.07)', // faint, technical
      },

      // Tighter, more technical border radius
      borderRadius: {
        theme: '0.5rem', // 8px, no more large bubbly corners
        '3xl': '1rem',   // Just 16px if you need something rounder
      },

      // Subtle, technical gradients if you must use them
backgroundImage: {
  'crypto-pattern': "url('/data/img1.png')",
  'node-gradient': 'linear-gradient(135deg, #f4f6fa 0%, #fff 70%, #e9ecf3 100%)',
  'node-connection': 'linear-gradient(to bottom, #2563eb, #1e40af)',
  'child-connection': 'linear-gradient(to right, #2563eb, #0ea5e9)',
},


      // Animation, unchanged
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};

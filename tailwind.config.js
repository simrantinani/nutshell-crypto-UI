/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  safelist: [
    'bg-green-500',
    'text-white',
    'border-green-600',
    'bg-yellow-400',
    'text-black',
    'border-yellow-600',
    'bg-red-500',
    'border-red-600',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Fira Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        surface: '#f4f6fa',
        'surface-alt': '#fff',
'node-bg': '#e0f2fe',  // Tailwind's sky-100 — soft blue tint
  'node-border': '#bae6fd',  // Tailwind's sky-200 — clear, visible border
        'node-ring': '#4f5d75',
        'node-text': '#23272f',
        'node-hover': '#f1f3f7',
        'tech-green': '#a8d5bf',
        'tech-green-hover': '#96cbb2',
        'tech-green-border': '#7fbda0',
        'tech-green-text': '#1f3f31',
        primary: '#1e293b',
        'primary-dark': '#0f172a',
        accent: '#2563eb',
        'accent-dark': '#1e40af',
        muted: '#e5e7eb',
        border: '#e1e5eb',
        'line-default': '#b0b8c1',
        'line-active': '#2563eb',
        'search-highlight': '#facc15',
      },
      boxShadow: {
        soft: '0 1.5px 8px 0 rgba(30,40,80,0.05)',
        md: '0 2px 16px 0 rgba(36,41,47,0.07)',
        'sidebar-glow': '0 0 0 2px #2563eb',
      },
      borderRadius: {
        theme: '0.7rem',
        '3xl': '1rem',
      },
      backgroundImage: {
        'crypto-pattern': "url('/data/img1.png')",
        'node-gradient': 'linear-gradient(135deg, #f4f6fa 0%, #fff 70%, #e9ecf3 100%)',
        'node-connection': 'linear-gradient(to bottom, #2563eb, #1e40af)',
        'child-connection': 'linear-gradient(to right, #2563eb, #0ea5e9)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'highlight-flash': 'highlightFlash 1.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        highlightFlash: {
          '0%': { backgroundColor: '#facc15' },
          '100%': { backgroundColor: 'transparent' },
        },
      },
    },
  },
  plugins: [],
};

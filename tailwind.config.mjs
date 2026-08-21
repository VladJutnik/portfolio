/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0b0b0c',
          elevated: '#141416',
          glass: 'rgba(20, 20, 22, 0.6)',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.15)',
        },
        text: {
          DEFAULT: '#f4f4f5',
          secondary: '#a1a1aa',
          muted: '#71717a',
        },
        accent: {
          DEFAULT: '#7c4dff',
          soft: '#5d30bf',
          cyan: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(124, 77, 255, 0.22)',
        'glow-sm': '0 0 20px rgba(124, 77, 255, 0.15)',
        'glow-cyan': '0 0 30px rgba(34, 211, 238, 0.12)',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #7c4dff 0%, #5d30bf 50%, #22d3ee 100%)',
        'gradient-soft': 'linear-gradient(135deg, rgba(124, 77, 255, 0.15), rgba(34, 211, 238, 0.08))',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

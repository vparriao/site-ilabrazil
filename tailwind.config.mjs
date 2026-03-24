/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#e73525',
          black: '#000000',
          white: '#ffffff',
          light: '#f5f5f5',
          border: '#e0e0e0',
          dark: '#221f1f',
        },
      },
      fontFamily: {
        gotham: ['Gotham', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        glass: '10px',
      },
      boxShadow: {
        soft: '0 8px 32px rgba(0, 0, 0, 0.05)',
        card: '0 4px 16px rgba(231, 53, 37, 0.08)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          '0%': { content: '0' },
          '100%': { content: '100%' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out',
        slideUp: 'slideUp 0.6s ease-out',
      },
    },
  },
  plugins: [],
};

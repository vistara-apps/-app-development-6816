/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(230, 20%, 95%)',
        'accent': 'hsl(160, 80%, 50%)',
        'primary': 'hsl(210, 80%, 50%)',
        'surface': 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(230, 30%, 15%)',
        'text-secondary': 'hsl(230, 20%, 45%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(230, 30%, 15%, 0.1)',
        'modal': '0 8px 24px hsla(230, 30%, 15%, 0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
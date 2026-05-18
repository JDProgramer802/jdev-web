/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        jdev: {
          blue: '#1A6EFF',      // Azul Eléctrico
          darkblue: '#0A2AFF',  // Azul Oscuro / Neón
          black: '#0D0D0D',     // Negro Profundo
          dark: '#121212',      // Gris Oscuro para tarjetas glassmorphic
          lightBg: '#F8FAFC',   // Fondo claro
          lightCard: '#FFFFFF', // Tarjeta clara
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(26, 110, 255, 0.35)',
        'glow-blue-strong': '0 0 35px rgba(26, 110, 255, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

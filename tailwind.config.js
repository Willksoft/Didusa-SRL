/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Public Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Paleta "ducto": tinta, chapa galvanizada y el azul claro de la marca con blanco y grises
        ducto: '#0a3560',
        galv: '#f1f5f8',
        chapa: '#cfd9e1',
        acero: '#4a5f73',
        frio: '#00a8e8',
        azul: '#0069b8',
        // alias para las páginas interiores que aún usan los nombres anteriores
        primary: '#0069b8',
        secondary: '#00a8e8',
        whatsapp: '#25D366',
        whatsappDark: '#128C7E',
        dark: '#0a3560',
        ink: '#0a3560',
        surface: '#f1f5f8',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        marquee2: 'marquee2 25s linear infinite',
        fadeInUp: 'fadeInUp 1s ease-out forwards',
        fadeInDown: 'fadeInDown 1s ease-out forwards',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-100%)' } },
        marquee2: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0%)' } },
        fadeInUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeInDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleX: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
      },
    },
  },
  plugins: [],
};

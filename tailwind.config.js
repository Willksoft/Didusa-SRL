/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Public Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Paleta "ducto": tinta, chapa galvanizada y el par frío/calor del aire acondicionado
        ducto: '#0c2233',
        galv: '#eef1f2',
        chapa: '#c9d1d6',
        acero: '#4f6270',
        frio: '#16a5c8',
        calor: '#ff5a2c',
        // alias para las páginas interiores que aún usan los nombres anteriores
        primary: '#0c2233',
        secondary: '#16a5c8',
        whatsapp: '#25D366',
        whatsappDark: '#128C7E',
        dark: '#0c2233',
        ink: '#0c2233',
        surface: '#eef1f2',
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

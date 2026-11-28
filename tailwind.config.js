/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#FAF8F5',
          surface: '#FFFFFF',
          olive: '#4A5335',
          'olive-dark': '#363D26',
          'olive-light': '#EDF0E6',
          crust: '#8C6239',
          'crust-dark': '#6E4B2A',
          'crust-light': '#F5EFE8',
          tomato: '#C83E2B',
          'tomato-dark': '#A63020',
          'tomato-light': '#FDF2F0',
          charcoal: '#262421',
          muted: '#57534E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', ' Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 10px 30px -5px rgba(74, 83, 53, 0.08), 0 4px 12px -2px rgba(140, 98, 57, 0.06)',
        'warm-lg': '0 20px 40px -10px rgba(74, 83, 53, 0.14), 0 8px 20px -4px rgba(140, 98, 57, 0.08)',
      },
    },
  },
  plugins: [],
};

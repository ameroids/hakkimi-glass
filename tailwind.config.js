export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14161a',
        silver: '#c9ced6',
        mist: '#eef1f4',
        ice: '#cfe6f3'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        outfit: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};

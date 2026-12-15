/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        mkaly: {
          ink: '#182f37',
          cream: '#edf4f1',
          orange: '#f04b32',
          gold: '#ffbd24'
        }
      }
    }
  },
  plugins: []
};

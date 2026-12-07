/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}', './App.tsx'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        panel: '#111111',
        card: '#151515',
        raised: '#1C1C1C',
        stroke: '#292929',
        accent: '#FF6A00',
        muted: '#888783',
      },
    },
  },
  plugins: [],
};

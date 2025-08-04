/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  // Tailwind v4 primarily uses CSS @config blocks
  // This file is kept for compatibility and IDE support
  content: [
    './apps/**/*.{js,jsx,ts,tsx}',
    './libs/**/*.{js,jsx,ts,tsx}',
  ],
};

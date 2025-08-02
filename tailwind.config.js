// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: "#3B82F6", // blue-500
          600: "#2563EB", // blue-600
        },
        secondary: {
          500: "#8B5CF6", // violet-500
        },
      },
    },
  },
  plugins: [],
}
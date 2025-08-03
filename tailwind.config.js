/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}', // App Router (если используешь Next.js 13+)
    './pages/**/*.{js,ts,jsx,tsx}', // Pages Router
    './components/**/*.{js,ts,jsx,tsx}', // Все компоненты
    './src/**/*.{js,ts,jsx,tsx}', // Если у тебя есть папка src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

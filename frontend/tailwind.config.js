/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mono: {
          bg: '#000000',
          card: '#111111',
          border: '#333333',
          primary: '#ffffff', // Pure white for primary elements
          secondary: '#171717', // Slightly lighter black
          text: '#ffffff',
          muted: '#a3a3a3', // Neutral-400
          accent: '#ffffff', // Replace orange alert with white or keep it for destructive
          destructive: '#ef4444', // Kept red for errors
        },
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['Fira Code', 'Monaco', 'monospace'],
      },
      boxShadow: {
        'glow-white': '0 0 20px -5px rgba(255, 255, 255, 0.4)',
        'hard': '4px 4px 0px 0px rgba(255,255,255,1)', // Brutalist shadow
        'hard-hover': '2px 2px 0px 0px rgba(255,255,255,1)',
      },
    },
  },
  plugins: [],
}

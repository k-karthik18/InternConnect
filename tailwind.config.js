/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ocean-blue': '#0066cc',
        'blue-violet': '#8b5cf6',
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(135deg, #0066cc 0%, #ffffff 100%)',
        'blue-violet-gradient': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
      }
    },
  },
  plugins: [],
}


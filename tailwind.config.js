/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: '#0A66C2',
          'blue-dark': '#004182',
          'blue-light': '#70B5F9',
        },
        airops: {
          purple: '#7C3AED',
          'purple-dark': '#5B21B6',
          'purple-light': '#DDD6FE',
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],

  theme: {
    extend: {
      colors: {
        ivory: "#f8f4ed",
        accent: "#f1e9dc",
        burgundy: "#6b1e2b",
        gold: "#c6a75e",
        charcoal: "#2e2a26",
        muted: "#5e5a55",
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

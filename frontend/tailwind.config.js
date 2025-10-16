/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF3A5C",
        secondary: "#FFC107",
        background: "#F8F8F8",
        textmain: "#1E1E1E",
        textsec: "#6B7280",
      },
    },
  },
  plugins: [],
};

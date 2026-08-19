/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0a0a0b",
        black2: "#141416",
        black3: "#1c1c1f",
        red: "#c8102e",
        "red-dark": "#5c0c1a",
        cream: "#f4f2ee",
        gray: "#8d8d94",
      },
      fontFamily: {
        anton: ["Anton", "sans-serif"],
        caveat: ["Caveat", "cursive"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

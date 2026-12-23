/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      colors: {
        maroon: {
          50: "#fbf4f2",
          100: "#f5e6e2",
          600: "#8b302f",
          700: "#742522",
          800: "#5c1d1d",
          900: "#431515"
        },
        saffron: "#c58b3b",
        cream: "#f8f5ef"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(52, 30, 20, .10)"
      }
    }
  },
  plugins: [],
};

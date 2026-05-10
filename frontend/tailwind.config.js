/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        app: "#0a192f",
        card: "#112240",
        borderCol: "#233554",
        textMain: "#ccd6f6",
        textMuted: "#8892b0",
        accentGold: "#f59e0b",
        accentTeal: "#64ffda",
      },
    },
  },
  plugins: [],
};

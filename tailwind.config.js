/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05070b",
        navy: "#071426",
        panel: "#0d1b2f",
        panel2: "#10243d",
        emerald: "#34d399",
        wine: "#8f1d37",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(5, 150, 105, 0.13)",
        card: "0 18px 60px rgba(0, 0, 0, 0.24)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

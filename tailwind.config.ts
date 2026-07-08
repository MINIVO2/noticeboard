import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f7fb",
          100: "#e7eef8",
          200: "#cadcf0",
          300: "#9fbfe3",
          400: "#6b98d3",
          500: "#4178c2",
          600: "#2f5fa6",
          700: "#284d86",
          800: "#26426f",
          900: "#24395d"
        }
      },
      boxShadow: {
        soft: "0 18px 45px -24px rgba(22, 34, 51, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;


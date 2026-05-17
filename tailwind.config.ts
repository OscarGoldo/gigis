import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FBF5EE",
          100: "#F2E3D0",
          200: "#E5C5A1",
          300: "#D4A372",
          400: "#B8824D",
          500: "#8B5A2B",
          600: "#6D4421",
          700: "#4F3018",
          800: "#321E0E",
          900: "#1A0F07",
        },
        gold: {
          400: "#D4AF37",
          500: "#C9A227",
          600: "#A8851D",
        },
        cream: {
          50: "#FDFBF7",
          100: "#F8F3EA",
          200: "#EDE4D3",
        },
        charcoal: {
          700: "#4F3018",
          800: "#321E0E",
          900: "#1A0F07",
        },
      },
      boxShadow: {
        soft: "0 28px 80px rgba(0, 0, 0, 0.26)",
      },
      fontFamily: {
        display: ["var(--font-playfair-display)", "serif"],
        body: ["var(--font-cormorant-garamond)", "serif"],
        ui: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

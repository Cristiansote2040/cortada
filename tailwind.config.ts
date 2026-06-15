import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B4513",
        "primary-dark": "#6B3410",
        "primary-light": "#A0522D",
        secondary: "#1C1917",
        accent: "#D4AF37",
        background: "#FDF6E9",
        surface: "#FFFFFF",
        "surface-dark": "#F5E6D3",
        asado: {
          red: "#B91C1C",
          green: "#166534",
          brown: "#78350F",
          cream: "#FEF3C7",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        chalk: ["Yellowtail", "cursive"],
        condensed: ["Bebas Neue", "sans-serif"],
        slab: ["Alfa Slab One", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
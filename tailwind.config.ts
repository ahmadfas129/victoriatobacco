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
        primary: {
          DEFAULT: "#1a1a1a",
          dark: "#0d0d0d",
        },
        gold: {
          light: "#f4e4c1",
          DEFAULT: "#d4af37",
          dark: "#aa8b2e",
        },
        luxury: {
          black: "#0a0a0a",
          gray: "#1e1e1e",
          "gray-light": "#2a2a2a",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

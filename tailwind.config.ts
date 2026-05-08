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
          DEFAULT: "#1E74C4",
          50: "#EFF7FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#1E74C4",
          700: "#1664A8",
          800: "#12508A",
          900: "#0F3D6E",
        },
        navy: {
          DEFAULT: "#1E3A5F",
          light: "#2D5882",
          dark: "#152B46",
        },
        "warm-white": "#FAFAF9",
        "warm-accent": "#F0E8DC",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

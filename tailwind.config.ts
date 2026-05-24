import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{md,mdx}",
  ],
  theme: {
    fontFamily: {
      primary: ["var(--font-orbitron)", "sans-serif"],
      secondary: ["var(--font-inter)", "sans-serif"],
      sans: ["var(--font-inter)", "Roboto", "sans-serif"],
    },
    container: {
      padding: {
        DEFAULT: "1.5rem",
        lg: "3rem",
      },
    },
    screens: {
      xsm: "300px",
      ssm: "400px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      xxl: "1436px",
    },
    extend: {
      colors: {
        body: "#010208",
        brand: {
          DEFAULT: "#2D6A4F",
          50: "#f0f9f4",
          100: "#dcf1e3",
          500: "#2D6A4F",
          700: "#1f4d39",
        },
      },
      boxShadow: {
        primary: "0px 4px 40px rgba(0, 0, 0, 0.03)",
      },
    },
  },
  plugins: [],
};
export default config;

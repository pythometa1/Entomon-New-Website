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
      primary: ["var(--font-heading)", "sans-serif"],
      secondary: ["var(--font-body)", "sans-serif"],
      sans: ["var(--font-body)", "Roboto", "sans-serif"],
    },
    container: {
      padding: {
        DEFAULT: "1.5rem",
        lg: "3rem",
      },
      // Deliberately excludes the xsm/ssm breakpoints below: those are meant
      // for one-off responsive utilities, not for the .container max-width
      // ladder — including them clamped .container to 300-400px on most
      // phones (300 <= viewport < 400), which broke mobile layout site-wide.
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        xxl: "1436px",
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
        body: "var(--ink)",
        brand: {
          DEFAULT: "var(--emerald-deep)",
          50: "var(--cream)",
          100: "var(--border-soft)",
          500: "var(--emerald-mid)",
          700: "var(--emerald-deep)",
        },
        accent: {
          DEFAULT: "var(--gold)",
          foreground: "var(--emerald-deep)",
        },
        cream: "var(--cream)",
      },
      boxShadow: {
        primary: "var(--shadow-soft)",
        elegant: "var(--shadow-elegant)",
      },
      borderRadius: {
        sm: "calc(var(--radius) - 4px)",
        md: "calc(var(--radius) - 2px)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
        "3xl": "calc(var(--radius) + 12px)",
        "4xl": "calc(var(--radius) + 16px)",
      },
      backgroundImage: {
        "gradient-emerald": "var(--gradient-emerald)",
        "gradient-gold": "var(--gradient-gold)",
      },
    },
  },
  plugins: [],
};
export default config;

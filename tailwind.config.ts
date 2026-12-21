import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./layouts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: c("ink"),
        paper: { DEFAULT: c("paper"), 2: c("paper-2") },
        white: c("white"),
        accent: { DEFAULT: c("accent"), deep: c("accent-deep"), hover: c("accent-deep"), light: c("accent"), soft: c("accent-soft") },
        success: c("success"),
        danger: c("danger"),
        star: c("star"),
        // Legacy names used by the original components, mapped onto the light system
        primary: { DEFAULT: c("accent"), hover: c("accent-deep"), light: c("accent") },
        secondary: { DEFAULT: c("accent"), hover: c("accent-deep"), light: c("accent") },
        darkBg: c("paper"),
        surface: { DEFAULT: c("white"), border: c("ink"), glass: c("white") },
        heading: c("ink"),
        bodyText: c("ink"),
        mutedText: c("ink"),
      },
      fontFamily: {
        heading: ["var(--font-ui)"],
        sans: ["var(--font-ui)"],
        mono: ["var(--font-mono-ui)"],
      },
      maxWidth: { page: "1200px" },
      boxShadow: {
        float: "var(--shadow-float)",
        lift: "var(--shadow-lift)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.16, 1, 0.3, 1)" },
      animation: {
        "marquee-left": "marquee 40s linear infinite",
        "marquee-right": "marquee 40s linear infinite reverse",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

import type { Config } from "tailwindcss";

/* Every colour and face resolves to a token in app/globals.css (:root). */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "var(--color-paper)", 2: "var(--color-paper-2)", 3: "var(--color-paper-3)" },
        ink: { DEFAULT: "var(--color-ink)", 2: "var(--color-ink-2)" },
        muted: "var(--color-muted)",
        rule: { DEFAULT: "var(--color-rule)", strong: "var(--color-rule-strong)" },
        accent: { DEFAULT: "var(--color-accent)", deep: "var(--color-accent-deep)", ink: "var(--color-accent-ink)", wash: "var(--color-accent-wash)" },
        error: "var(--color-error)",
        success: "var(--color-success)",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.25rem" }],
        sm: ["0.875rem", { lineHeight: "1.375rem" }],
        base: ["1rem", { lineHeight: "1.6rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "1.9rem" }],
      },
      maxWidth: { container: "1280px" },
      borderRadius: { control: "8px", card: "12px", panel: "16px" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      transitionDuration: { micro: "120ms", short: "200ms", long: "420ms" },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;

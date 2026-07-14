import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        elevated: "var(--surface-elevated)",
        foreground: "var(--foreground)",
        secondary: "var(--secondary)",
        muted: "var(--muted)",
        border: "var(--border)",
        crimson: "var(--primary)",
        "crimson-hover": "var(--primary-hover)",
        success: "var(--success)",
        warning: "var(--warning)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        mono: ["var(--font-code)", "monospace"],
      },
      keyframes: {
        "gradient-flow": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0) scale(1)",
            backgroundPosition: "0% 50%",
          },
          "50%": {
            transform: "translate3d(0, 0, 0) scale(1.08)",
            backgroundPosition: "100% 50%",
          },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.45", transform: "scale(0.98)" },
          "50%": { opacity: "0.75", transform: "scale(1.05)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "64px 64px" },
        },
        "particle-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        "noise-shift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-2%, 2%, 0)" },
        },
      },
      animation: {
        "gradient-flow": "gradient-flow 22s ease-in-out infinite",
        "glow-pulse": "glow-pulse 16s ease-in-out infinite",
        "grid-pan": "grid-pan 24s linear infinite",
        "particle-drift": "particle-drift 10s ease-in-out infinite",
        "noise-shift": "noise-shift 18s steps(2, end) infinite",
      },
      boxShadow: {
        "crimson-soft": "0 0 80px rgba(193, 18, 31, 0.18)",
        "crimson-strong": "0 0 120px rgba(193, 18, 31, 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;
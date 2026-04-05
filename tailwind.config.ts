import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        card: "var(--color-card)",
        accent: "var(--color-accent-primary)",
        "accent-fg": "var(--color-accent-fg)",
        "text-primary": "var(--color-text-primary)",
        "text-muted": "var(--color-text-muted)",
        "border-subtle": "var(--color-border)",
        divider: "var(--color-divider)",
        "accent-secondary": "var(--color-accent-secondary)",
      },
      fontFamily: {
        display: ["var(--font-bebas-neue)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "6px",
        lg: "6px",
      },
      maxWidth: {
        readable: "42rem",
      },
      fontSize: {
        "display-xl": ["clamp(3rem,12vw,8rem)", { lineHeight: "0.95" }],
        "display-lg": ["clamp(2.5rem,8vw,5rem)", { lineHeight: "1" }],
      },
      keyframes: {
        "blob-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(4%, -3%) scale(1.03)" },
          "66%": { transform: "translate(-3%, 4%) scale(0.98)" },
        },
      },
      animation: {
        "blob-drift": "blob-drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

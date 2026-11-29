import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "var(--bg-void)",
        elevated: "var(--bg-elevated)",
        subtle: "var(--bg-subtle)",
        paper: "var(--bg-paper)",
        crimson: {
          DEFAULT: "var(--accent-crimson)",
          bright: "var(--accent-crimson-bright)",
        },
        apple: "var(--accent-apple)",
        "l-slate": "var(--accent-l)",
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
          dark: "var(--ink-dark)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        jp: ["var(--font-jp)", "serif"],
      },
      borderColor: {
        subtle: "var(--border-subtle)",
        crimson: "var(--border-crimson)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

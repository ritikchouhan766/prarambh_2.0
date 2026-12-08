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
        teal: {
          DEFAULT: "var(--brand-teal)",
          light: "var(--brand-teal-light)",
          pale: "var(--brand-teal-pale)",
          dark: "var(--brand-teal-dark)",
        },
        blue: {
          DEFAULT: "var(--brand-blue)",
          light: "var(--brand-blue-light)",
          pale: "var(--brand-blue-pale)",
        },
        navy: {
          DEFAULT: "var(--text-primary)",
          light: "var(--text-muted)",
          pale: "var(--surface-soft)",
        },
        coral: {
          DEFAULT: "var(--brand-coral)",
          light: "var(--brand-coral-light)",
          pale: "var(--brand-coral-pale)",
        },
        gold: {
          DEFAULT: "var(--brand-gold)",
          light: "var(--brand-gold-light)",
          pale: "var(--brand-gold-pale)",
        },
        sage: {
          DEFAULT: "var(--brand-sage)",
          light: "var(--brand-sage-light)",
          pale: "var(--brand-sage-pale)",
        },
        sand: { DEFAULT: "var(--surface-page)", light: "var(--surface)" },
        slate: "var(--text-primary)",
        body: "var(--text-body)",
        muted: "var(--text-muted)",
        border: "var(--border)",
        off: "var(--surface-off)",
      },
      fontFamily: {
        serif: ["Manrope", "sans-serif"],
        sans: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        card: "var(--radius-card)",
        "card-lg": "var(--radius-media)",
      },
      boxShadow: {
        sm: "var(--shadow-card)",
        DEFAULT: "var(--shadow-card)",
        lg: "var(--shadow-raised)",
        teal: "0 6px 20px color-mix(in srgb, var(--brand-teal) 30%, transparent)",
      },
      screens: {
        mobile: "540px",
        tablet: "768px",
        desktop: "1024px",
        nav: "1200px",
        wide: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;

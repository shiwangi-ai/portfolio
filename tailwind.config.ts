import type { Config } from "tailwindcss";

/**
 * Tailwind config for Shiwangi's portfolio.
 * - Dark mode is toggled by a `class="dark"` on <html>.
 * - Japanese-aesthetic pinks and roses are exposed as custom colors
 *   so they can be used with Tailwind utilities (e.g. `bg-soft-pink`).
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "soft-pink": "#FFF5F8",
        "light-pink": "#FFF0F5",
        "card-pink": "#F4C0D1",
        "button-pink": "#ED93B1",
        "deep-rose": "#993556",
        "charcoal": "#2C2C2A",
        "near-black": "#1E1E1E",
        "muted-gray": "#5F5E5A",
        "muted-light-gray": "#B4B2A9",
      },
      fontSize: {
        h1: "36px",
        h2: "24px",
      },
      lineHeight: {
        body: "1.7",
      },
      boxShadow: {
        "pink-soft": "0 8px 24px -8px rgba(153, 53, 86, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;

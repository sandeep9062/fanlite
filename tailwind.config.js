/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A1A1A",
        paper: "#FAFAF8",
        accent: "#8B5CF6",
        "accent-dark": "#7C3AED",
        "neon-green": "#10B981",
        "neon-green-dark": "#059669",
        "dark-bg": "#090A0F",
        "dark-card": "#12131A",
        "dark-border": "#2D2E3A",
        frost: "rgba(255, 255, 255, 0.05)",
        "brand-green": "#0E7C5A",
        "brand-gold": "#E8A33D",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Fraunces", "serif"],
        mono: ["JetBrains Mono", "monospace"],
        alt: ["DM Sans", "sans-serif"],
      },
      backdropBlur: {
        md: "12px",
        xl: "24px",
        "2xl": "40px",
      },
    },
  },
  plugins: [],
};

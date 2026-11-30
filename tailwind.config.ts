import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7F0",
        cream: "#F3EBDD",
        gold: { DEFAULT: "#B8955A", dark: "#8C6D3C", text: "#866434" },
        ink: "#3A3128",
        muted: "#6E6257",
      },
      fontFamily: {
        ruqaa: ["var(--font-ruqaa)", "serif"],
        naskh: ["var(--font-amiri)", "serif"],
        latin: ["var(--font-cormorant)", "serif"],
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
      },
      animation: { "pulse-ring": "pulseRing 1.8s ease-out infinite" },
    },
  },
  plugins: [],
} satisfies Config;

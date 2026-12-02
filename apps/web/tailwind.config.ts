import type { Config } from "tailwindcss";

// "Black & kiwi" design tokens — dark-first.
// kiwi = primary actions & highlights (always paired with dark text for contrast).
// Legacy token names (ocean, gold, teal, slate, night) resolve to the same palette so older markup keeps working.
const KIWI = "#9AE33B";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kiwi: { DEFAULT: KIWI, hover: "#B0EE5E", light: "#C9F59A", deep: "#16210A", seed: "#2B1E12" },
        ink: { DEFAULT: "#0A0A0A", text: "#EDEDED" },
        ocean: { DEFAULT: "#121212", deep: "#050505" },
        gold: { DEFAULT: KIWI },
        teal: { DEFAULT: KIWI, ink: "#C9F59A", light: "#C9F59A", soft: "#16210A" },
        slate: { ink: "#EDEDED", body: "#C7C7C7", muted: "#8F8F8F", line: "#262626", line2: "#383838", soft: "#1B1B1B" },
        paper: "#0A0A0A",
        night: { bg: "#0A0A0A", surface: "#131313", soft: "#1B1B1B", line: "#262626", line2: "#383838" },
        whatsapp: "#25D366",
      },
      fontFamily: {
        ar: ["Tajawal", "Inter", "sans-serif"],
        en: ["Inter", "Tajawal", "sans-serif"],
      },
      borderRadius: { xl2: "1.25rem", xl3: "1.75rem" },
      boxShadow: {
        card: "0 8px 24px rgba(0,0,0,0.45)",
        lift: "0 30px 80px rgba(0,0,0,0.65)",
        glow: "0 0 0 1px rgba(154,227,59,0.45), 0 10px 36px rgba(154,227,59,0.22)",
      },
      maxWidth: { site: "80rem" },
    },
  },
  plugins: [],
};

export default config;

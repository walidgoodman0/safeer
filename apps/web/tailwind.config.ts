import type { Config } from "tailwindcss";

// "Night & neon" design tokens — dark-first.
// Legacy token names (ocean, gold, teal, slate, night) are kept so existing markup keeps working,
// but now resolve to the neon palette: violet = primary actions, cyan = highlights.
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        violet: { DEFAULT: "#7C5CFF", hover: "#8F73FF", light: "#B9A8FF", deep: "#1C1640" },
        cyan: { DEFAULT: "#22D3EE", light: "#67E8F9", deep: "#0B2A33" },
        ink: { DEFAULT: "#0B0F1A", text: "#E8ECF7" },
        // legacy names → neon palette
        ocean: { DEFAULT: "#0E1324", deep: "#070A12" },
        gold: { DEFAULT: "#22D3EE" },
        teal: { DEFAULT: "#7C5CFF", ink: "#B9A8FF", light: "#B9A8FF", soft: "#1C1640" },
        slate: { ink: "#E8ECF7", body: "#C3CAE0", muted: "#9AA3BF", line: "#232A45", line2: "#343C60", soft: "#161B2E" },
        paper: "#0B0F1A",
        night: { bg: "#0B0F1A", surface: "#121829", soft: "#161B2E", line: "#232A45", line2: "#343C60" },
        whatsapp: "#25D366",
      },
      fontFamily: {
        ar: ["Tajawal", "Inter", "sans-serif"],
        en: ["Inter", "Tajawal", "sans-serif"],
      },
      borderRadius: { xl2: "1.25rem", xl3: "1.75rem" },
      boxShadow: {
        card: "0 8px 24px rgba(0,0,0,0.35)",
        lift: "0 30px 80px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(124,92,255,0.45), 0 10px 40px rgba(124,92,255,0.35)",
        "glow-cyan": "0 0 0 1px rgba(34,211,238,0.45), 0 10px 40px rgba(34,211,238,0.25)",
      },
      maxWidth: { site: "80rem" },
    },
  },
  plugins: [],
};

export default config;

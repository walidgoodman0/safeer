import type { Config } from "tailwindcss";

// Design tokens — mirror of the "02 · الألوان والأصول البصرية" board.
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: { DEFAULT: "#0A2540", deep: "#071B30" },
        gold: { DEFAULT: "#F4A261" },
        teal: { DEFAULT: "#2A9D8F", ink: "#1F7A6F", light: "#5CC8B9", soft: "#E3F4F1" },
        slate: { ink: "#1E293B", body: "#334155", muted: "#5B6B7F", line: "#E2E8F0", line2: "#CBD5E1", soft: "#EEF3F8" },
        paper: "#FAFAFA",
        night: { bg: "#0B1220", surface: "#111A2E", soft: "#16213A", line: "#1F2A44", line2: "#33415F" },
        whatsapp: "#25D366",
      },
      fontFamily: {
        ar: ["Tajawal", "Inter", "sans-serif"],
        en: ["Inter", "Tajawal", "sans-serif"],
      },
      borderRadius: { xl2: "1.25rem", xl3: "1.75rem" },
      boxShadow: {
        card: "0 4px 12px rgba(10,37,64,0.08)",
        lift: "0 24px 60px rgba(10,37,64,0.18)",
      },
      maxWidth: { site: "80rem" },
    },
  },
  plugins: [],
};

export default config;

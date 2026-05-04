import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest:   { DEFAULT: "#1C2B1C", light: "#243524", dark: "#111A11" },
        moss:     { DEFAULT: "#2E4A2E", light: "#3D6040" },
        sage:     { DEFAULT: "#7A9E7A", light: "#9ABE9A", dark: "#5A7E5A" },
        gold:     { DEFAULT: "#C9A84C", light: "#DFC070", dark: "#A8882C" },
        amber:    { DEFAULT: "#E8C97A", light: "#F5DFA0" },
        cream:    { DEFAULT: "#FAF7F2", dark: "#F0EBE3" },
        linen:    { DEFAULT: "#F0EBE3", dark: "#E4DDD3" },
        stone:    { DEFAULT: "#8A7F74", light: "#A09690", dark: "#6A5F54" },
        charcoal: { DEFAULT: "#2A2A2A" },
        ivory:    { DEFAULT: "#FDFAF5" },
      },
      fontFamily: {
        serif:   ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans:    ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono:    ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem,8vw,7rem)",   { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "display-xl":  ["clamp(2.8rem,6vw,5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg":  ["clamp(2rem,4vw,3.5rem)",   { lineHeight: "1.1",  letterSpacing: "-0.015em" }],
        "display-md":  ["clamp(1.5rem,3vw,2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      transitionTimingFunction: {
        "expo-out":  "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo-in":   "cubic-bezier(0.7, 0, 0.84, 0)",
        "circ-out":  "cubic-bezier(0, 0.55, 0.45, 1)",
      },
      animation: {
        "fade-up":    "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
        "shimmer":    "shimmer 2.5s infinite",
      },
      keyframes: {
        fadeUp:   { from: { opacity: "0", transform: "translateY(30px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        fadeIn:   { from: { opacity: "0" }, to: { opacity: "1" } },
        shimmer:  { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.4" } },
      },
      backgroundImage: {
        "grain": "url('/images/noise.png')",
        "gradient-forest": "linear-gradient(135deg, #1C2B1C 0%, #2E4A2E 100%)",
        "gradient-gold":   "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
        "gradient-warm":   "linear-gradient(180deg, rgba(250,247,242,0) 0%, #FAF7F2 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

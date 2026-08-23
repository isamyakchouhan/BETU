import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: "#04060B",
        midnight: "#060A14",
        "midnight-blue": "#0A1428",
        "deep-violet": "#170B2E",
        "deep-violet-2": "#1B1035",
        electric: "#3B82F6",
        "electric-soft": "#38BDF8",
        "violet-soft": "#A78BFA",
        "violet-deep": "#8B5CF6",
        "indigo-betu": "#6366F1",
        neon: "#6D4AFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "glow-violet": "0 0 40px rgba(139, 92, 246, 0.35)",
        "glow-violet-lg": "0 0 80px rgba(139, 92, 246, 0.45)",
        "glow-electric": "0 0 40px rgba(56, 189, 248, 0.3)",
        "glow-mix": "0 0 60px rgba(99, 102, 241, 0.35)",
        "inner-line": "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "80%, 100%": { transform: "scale(1.9)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        aurora: {
          "0%, 100%": { transform: "translate(-6%, -4%) scale(1)" },
          "50%": { transform: "translate(6%, 4%) scale(1.08)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.6s cubic-bezier(0.4,0,0.2,1) infinite",
        blink: "blink 2.4s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        aurora: "aurora 16s ease-in-out infinite",
        "spin-slow": "spin-slow 16s linear infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // New HSMKRT x Lando Norris Fusion Palette (Zero old blue/indigo)
        bone: {
          DEFAULT: "#F0EFEB",
          raised: "#FFFFFF",
          border: "#D4D2C9",
          muted: "#DFDED9",
          drawer: "#BCBBB4",
        },
        olive: {
          DEFAULT: "#1E211B",
          raised: "#282C20",
          border: "#3A3F32",
        },
        espresso: {
          DEFAULT: "#302C1A",
          muted: "#635F4D",
        },
        lime: {
          acid: "#D2FF00",
          dim: "#B4DB00",
        },
        blush: {
          DEFAULT: "#FFABB7",
          crimson: "#D32254",
        },
        marigold: "#FFD955",
        mint: "#9DD5D6",
        tangerine: "#EC732E",
        // Keep semantic aliases mapped cleanly so any untouched utility stays cohesive
        void: {
          DEFAULT: "#1E211B",
          raised: "#282C20",
          border: "#3A3F32",
        },
        signal: {
          DEFAULT: "#D2FF00",
          dim: "#B4DB00",
          light: "#E4FF66",
        },
        terminal: {
          green: "#D2FF00",
        },
        ink: {
          DEFAULT: "#302C1A",
          muted: "#635F4D",
        },
        paper: {
          DEFAULT: "#F0EFEB",
          muted: "#A6A89E",
        },
      },
      fontFamily: {
        caps: ["var(--font-caps)", "Impact", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1320px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marqueeReverse 32s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#25231F",
          muted: "#57534B",
          light: "#685F51",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          warm: "#F8F6F1",
          soft: "#F1EDE4",
        },
        rule: "#E2DCD0",
        accent: "var(--accent)",
        night: {
          DEFAULT: "#191816",
          surface: "#23211E",
          soft: "#2B2823",
          rule: "#403B33",
          text: "#F4F0E7",
          muted: "#C6BDAF",
          subtle: "#ACA293",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
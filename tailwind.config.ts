import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      haze: "var(--haze)",
      ink: "var(--ink)",
      slate: "var(--slate)",
      line: "var(--line)",
      tint: "var(--tint)",
      signal: "var(--signal)",
      mist: "var(--mist)",
    },
    borderRadius: { none: "0px", DEFAULT: "4px" },
    boxShadow: { none: "none" },
    backgroundImage: {},
    fontFamily: {
      display: ["var(--font-display)", "Arial", "sans-serif"],
      serif: ["var(--font-body)", "Georgia", "serif"],
    },
    extend: {
      borderColor: { DEFAULT: "var(--line)" },
    },
  },
  plugins: [],
};
export default config;

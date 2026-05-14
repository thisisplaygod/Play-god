import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        antique: "#faf6f1",
        parchment: "#f4ede4",
        blush: "#f0d8d0",
        "deep-blush": "#d9b5aa",
        rose: "#c49090",
        silver: "#c8ccd4",
        pewter: "#8c8fa0",
        ink: "#2c2428",
        "ink-soft": "#4a3c3a",
      },
      fontFamily: {
        script: ["Pinyon Script", "cursive"],
        display: ["GFS Didot", "serif"],
        body: ["Cormorant Infant", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;

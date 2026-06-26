import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Ecological luxury" earthy palette
        cream: "#F3EEE3",
        sand: "#E7DECC",
        stone: "#C9BBA4",
        clay: "#A8694A",
        terracotta: "#B5764E",
        moss: "#5B6149",
        olive: "#7C805F",
        ink: "#2A2620",
        bark: "#4A4133",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;

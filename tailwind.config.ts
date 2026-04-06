import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        sage: "#5C7A6E",
        "sage-light": "#7A9E90",
        "sage-pale": "#E8F0EC",
        gold: "#B8975A",
        cream: "#F8F5F0",
        ivory: "#FDFAF6",
        stone: "#6B6860",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;

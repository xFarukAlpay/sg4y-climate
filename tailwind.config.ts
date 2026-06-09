import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        leaf: "#8fc24a",
        basin: "#253d8f",
        sky: "#3b97d2",
        amber: "#F8a01b",
        ink: "#2c3e50"
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "Open Sans", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(59, 151, 210, 0.28)"
      }
    }
  },
  plugins: []
};

export default config;

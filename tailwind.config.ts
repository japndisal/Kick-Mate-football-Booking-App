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
        orange: {
          primary: "#F97316",
          dark: "#EA6C0A",
          light: "#FB923C",
        },
        amber: {
          accent: "#FBBF24",
        },
        dark: {
          bg: "#0A0A0A",
          card: "#1A1A1A",
          surface: "#242424",
          border: "#2E2E2E",
        },
      },
      fontFamily: {
        jost: ["Jost", "sans-serif"],
      },
      backgroundImage: {
        "orange-gradient": "linear-gradient(135deg, #F97316 0%, #FBBF24 100%)",
        "card-gradient": "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.9) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp: { from: { transform: "translateY(20px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
      },
    },
  },
  plugins: [],
};
export default config;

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
        heading: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-lato)", "sans-serif"],
      },
      colors: {
        saffron: {
          50: "#fff8f0",
          100: "#ffefd6",
          200: "#ffd9a0",
          300: "#ffbb5c",
          400: "#ff9d1f",
          500: "#f07d00",
          600: "#c75e00",
          700: "#9e4400",
          800: "#7a3400",
          900: "#5c2700",
        },
        crimson: {
          500: "#b91c1c",
          600: "#991b1b",
          700: "#7f1d1d",
        },
        gold: {
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        ink: {
          900: "#0f0a04",
          800: "#1a1208",
          700: "#2d1f0d",
          600: "#3d2b12",
        },
        parchment: {
          50: "#fdf8f0",
          100: "#f9f0e0",
          200: "#f2ddb8",
        },
      },
      backgroundImage: {
        "mandala-pattern":
          "radial-gradient(circle at 50% 50%, rgba(240,125,0,0.05) 0%, transparent 70%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        shimmer: "shimmer 1.5s infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

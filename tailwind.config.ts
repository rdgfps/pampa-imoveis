import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        ink: {
          50: "#f4f6f7",
          100: "#dfe4e8",
          200: "#b9c4cc",
          300: "#8d9da8",
          400: "#5d7180",
          500: "#3c4f5e",
          600: "#283845",
          700: "#1c2b3a",
          800: "#15212c",
          900: "#0f161e",
          950: "#090d12",
        },
        brass: {
          50: "#fbf7ef",
          100: "#f3e8d2",
          200: "#e6cea3",
          300: "#d6b074",
          400: "#c79a52",
          500: "#b08d57",
          600: "#967143",
          700: "#765737",
          800: "#5c4530",
          900: "#4b3a29",
        },
        sand: {
          50: "#fafaf8",
          100: "#f2f1ec",
          200: "#e7e4da",
        },
        status: {
          available: "#2f7a4f",
          reserved: "#b08d57",
          rented: "#3c4f5e",
          sold: "#8d2f2f",
        },
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(15 22 30 / 0.04), 0 1px 3px 0 rgb(15 22 30 / 0.06)",
        lifted: "0 4px 6px -2px rgb(15 22 30 / 0.06), 0 12px 24px -8px rgb(15 22 30 / 0.10)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.4s ease forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

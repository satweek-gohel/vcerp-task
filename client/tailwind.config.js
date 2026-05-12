/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        bg: "#0f1117",
        card: "#181c27",
        card2: "#1e2333",
        purple: {
          DEFAULT: "#7c6ff7",
          soft: "rgba(124,111,247,0.15)",
          glow: "rgba(124,111,247,0.3)",
          light: "#a78bfa",
        },
        emerald: {
          task: "#34d39a",
          soft: "rgba(52,211,154,0.12)",
        },
        amber: {
          task: "#f59e47",
          soft: "rgba(245,158,71,0.12)",
        },
        danger: {
          DEFAULT: "#f47171",
          soft: "rgba(244,113,113,0.1)",
        },
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.35)",
        purple: "0 8px 24px rgba(124,111,247,0.3)",
        "purple-sm": "0 4px 16px rgba(124,111,247,0.3)",
        green: "0 0 8px rgba(52,211,154,0.4)",
      },
      animation: {
        "slide-in": "slideIn 0.25s ease",
        spin: "spin 0.7s linear infinite",
      },
      keyframes: {
        slideIn: {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

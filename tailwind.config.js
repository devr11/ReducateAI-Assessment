/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1A1A2E",
        accent: "#E94560",
        secondary: "#0F3460",
        gold: "#F5A623",
        light: "#F8F9FF",
        ink: "#101820",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
        display: ["Sora", "Inter", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 25px 50px rgba(233, 69, 96, 0.24)",
        soft: "0 25px 50px rgba(0, 0, 0, 0.1)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        pulseLine: {
          "0%, 100%": { transform: "scaleX(0.35)", opacity: "0.45" },
          "50%": { transform: "scaleX(1)", opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        tilt: {
          "0%, 100%": { transform: "rotate(-2deg) translateY(0)" },
          "50%": { transform: "rotate(2deg) translateY(-8px)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        marqueeReverse: "marqueeReverse 30s linear infinite",
        pulseLine: "pulseLine 2.8s ease-in-out infinite",
        slideUp: "slideUp 0.8s ease both",
        tilt: "tilt 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

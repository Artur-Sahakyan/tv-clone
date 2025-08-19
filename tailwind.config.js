/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        main: "#FF0044",
        background: "#131314",
        primary: "#E3E3E3",
        "secondary-100": "#C4C7C5",
        "secondary-200": "#444746",
        "secondary-300": "#303030",
        "secondary-400": "#1E1E1E",
        "black-30": "#0000004D",
      },

      keyframes: {
        flipInX: {
          "0%": {
            transform: "perspective(400px) rotateX(90deg)",
            opacity: "0",
          },
          "40%": {
            transform: "perspective(400px) rotateX(-10deg)",
          },
          "70%": {
            transform: "perspective(400px) rotateX(10deg)",
          },
          "100%": {
            transform: "perspective(400px) rotateX(0deg)",
            opacity: "1",
          },
        },

        hinge: {
          "0%": {
            transform: "rotate(0)",
            transformOrigin: "top left",
            opacity: "1",
          },
          "20%, 60%": {
            transform: "rotate(80deg)",
            transformOrigin: "top left",
            opacity: "1",
          },
          "80%": {
            transform: "rotate(60deg)",
            transformOrigin: "top left",
            opacity: "0",
          },
          "100%": { transform: "translateY(700px)", opacity: "0" },
        },
      },
      animation: {
        flipInX: "flipInX 1s ease-in-out both",
        hinge: "hinge 2s ease-in-out forwards",
      },
    },
  },
  plugins: [],
};

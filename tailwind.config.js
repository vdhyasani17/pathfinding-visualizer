import { transform } from 'typescript';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      keyframes: {
        wall: {
          "0%": {
            transform: "scale(0.6)",
          },
          "100%": {
            transform: "scale(1)",
          }
        }
      },
      animation: {
        wall: "wall 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
        bounceTemp: "bounce 0.3s"
      }
    },
  },
  plugins: [],
}


/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        chocolate: ['"TT Chocolates"', 'Montserrat', 'sans-serif'], // global chocolate font
        hero: ['Pacifico', 'cursive'], // for hero headings
      },
      colors: {
        chocolate: {
          50: "#f8eee7",
          100: "#f1dfce",
          300: "#d4a373",
          400: "#bb8b52",
          500: "#b36b36",
          600: "#904e21",
          700: "#6a3d1a",
          800: "#4a2b10",
          900: "#2e1a09",
          1000: "#1c0f04"
        },
      },
      boxShadow: {
        'chocolate-light': '0 2px 8px rgba(211, 163, 115, 0.5)',
        'chocolate-dark': '0 4px 15px rgba(107, 58, 16, 0.8)',
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0)" },
        },
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.3)", opacity: "0.2" },
        },
        rippleClick: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(2)", opacity: "0" },
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 1.2s ease-in-out infinite",
        rippleClick: "rippleClick 0.4s ease forwards",
      },
      transitionDuration: {
        fastest: "40ms",
        fast: "100ms",
        normal: "200ms",
        slow: "500ms",
      },
      transitionTimingFunction: {
        easeInOutCustom: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionProperty: {
        'box-shadow-filter': 'box-shadow, filter',
      }
    }
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          700: "#3b1970",
          600: "#5426a7",
          500: "#6b3bd2",
          400: "#7c4dff",
          300: "#a58af6",
        },
        accent: {
          500: "#3f7ff0",
        },
        paper: "#ffffff",
        lavender: "#f4ecff",
      },
      borderRadius: {
        xl: "18px",
        "2xl": "24px",
      },
      boxShadow: {
        card: "0 4px 18px rgba(22, 8, 60, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

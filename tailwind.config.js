/** @type {import('tailwindcss').Config} */
export default {
  // v4: tidak perlu content
  darkMode: 'class',                // << penting untuk toggle manual
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f8f5ff",
          100: "#efe8ff",
          200: "#ddccff",
          300: "#c2a3ff",
          400: "#a879fb",
          500: "#935df4",
          600: "#670181", // ← ganti ke HEX logo kamu jika punya
          700: "#692faf",
          800: "#55278e",
          900: "#431f6f",
        },
      },
    },
  },
  plugins: [],
}

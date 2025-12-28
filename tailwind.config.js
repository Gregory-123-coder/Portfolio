/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        card: "#111827",
        accent: "#6366f1"
      }
    }
  },
  plugins: [],
}

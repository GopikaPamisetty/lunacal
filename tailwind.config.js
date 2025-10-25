/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#111827",       // ← background
        card: "#1F2937",       // ← card / panel color
        accent: "#3B82F6",     // ← accent blue for buttons
      },
    },
  },
  plugins: [],
};

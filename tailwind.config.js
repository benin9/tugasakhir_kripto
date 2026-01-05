/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Pastiin ini include .jsx
  ],
  theme: {
  extend: {
    colors: {
      primary: '#2563eb',   // biru
      secondary: '#1e293b', // abu gelap
      accent: '#22c55e',    // hijau
    },
  },
},

}
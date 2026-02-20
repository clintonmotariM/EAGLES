/** @type {import('tailwindcss').Config} */
 export default {
   content: [
     "./index.html",
     "./src/App.jsx",
     "./src/main.jsx",
     "./src/components/**/*.{js,ts,jsx,tsx}",
     "./src/data/**/*.js",
     "./src/theme/**/*.js"
    ],
   theme: {
     extend: {},
   },
   plugins: [],
 }


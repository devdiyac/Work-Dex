/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  safelist: [
    'bg-blue-500', 'bg-indigo-500', 'bg-amber-500', 'bg-purple-500',
    'bg-blue-300', 'bg-indigo-300', 'bg-amber-300', 'bg-purple-300',
    'text-blue-500', 'text-indigo-500', 'text-amber-500', 'text-purple-500',
    'text-blue-300', 'text-indigo-300', 'text-amber-300', 'text-purple-300',
    'border-blue-500', 'border-indigo-500', 'border-amber-500', 'border-purple-500',
    'from-blue-500', 'to-purple-600',
    'text-yellow-300', 'text-yellow-400',
    'text-blue-400'
  ],
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'Garamond', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        modern: {
          primary: '#3B82F6',
          secondary: '#8B5CF6',
          accent: '#06B6D4',
          light: '#F8F9FA',
          dark: '#0F172A',
        }
      },
      boxShadow: {
        'modern': '0 4px 20px rgba(59, 130, 246, 0.08)',
        'modern-lg': '0 8px 32px rgba(59, 130, 246, 0.12)',
      },
      backdropFilter: {
        'none': 'none',
        'sm': 'blur(4px)',
        'md': 'blur(10px)',
        'lg': 'blur(20px)',
      }
    },
  },
  plugins: [],
}

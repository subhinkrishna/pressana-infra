/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fadeIn': 'fadeIn 0.9s ease-out forwards',
        'slideUp': 'slideUp 0.9s ease-out forwards',
        'slideInLeft': 'slideInLeft 0.9s ease-out forwards',
        'slideInRight': 'slideInRight 0.9s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'scaleIn': 'scaleIn 0.7s ease-out forwards',
      },
      colors: {
        'primary': {
          '50': '#ebf4ff',
          '100': '#dbe9ff',
          '200': '#bfd5ff',
          '300': '#98b8ff',
          '400': '#6f91ff',
          '500': '#4e69ff',
          '600': '#2e3dfd',
          '700': '#222de0',
          '800': '#1f29b4',
          '900': '#222c8d',
          '950': '#0e113a',
        },
        'secondary': {
          '50': '#faf8ec',
          '100': '#f4edcd',
          '200': '#ebd99d',
          '300': '#dfbf65',
          '400': '#d7ac48',
          '500': '#c5912d',
          '600': '#a97125',
          '700': '#885320',
          '800': '#714422',
          '900': '#613a22',
          '950': '#381d10',
        }
      }
    },
  },
  plugins: [],
}


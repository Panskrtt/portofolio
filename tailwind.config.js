/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#f5f6f8',
        ink: '#0c1220',
        mute: '#566075',
        line: '#d3d8e2',
        accent: '#2b45f5',
      },
    },
  },
  plugins: [],
}

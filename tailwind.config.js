/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0E100F',
          900: '#141715',
          850: '#1B1F1D',
          800: '#232825',
          700: '#2E3430',
        },
        parchment: {
          50: '#FAF8F4',
          100: '#F4F1EA',
          200: '#E8E3D9',
          300: '#D6CFC2',
        },
        olive: {
          400: '#7C9A82',
          500: '#56755D',
          600: '#3D5744',
          700: '#2C4032',
        },
        bronze: {
          300: '#D4A86E',
          400: '#C49250',
          500: '#A87638',
          600: '#875C28',
        },
        slate: {
          muted: '#6C736E',
          soft: '#9AA19B',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b0a08',
        panel: '#161310',
        panel2: '#1e1a13',
        panel3: '#221c14',
        gold: '#f4c430',
        goldDeep: '#c9891a',
        goldDim: '#8a6a1f',
        cream: '#f4efe1',
        muted: '#a39a86',
        muted2: '#6f6656',
        red: '#c1442e',
        redDeep: '#8f2f1f',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        label: ['Oswald', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        app: '920px',
      },
    },
  },
  plugins: [],
};

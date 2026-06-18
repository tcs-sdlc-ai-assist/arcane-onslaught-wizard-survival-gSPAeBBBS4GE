/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f0ff',
          magenta: '#ff00e5',
          green: '#39ff14',
          orange: '#ff6600',
          purple: '#bf00ff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 8px #00f0ff, 0 0 20px #00f0ff',
        'neon-magenta': '0 0 8px #ff00e5, 0 0 20px #ff00e5',
        'neon-green': '0 0 8px #39ff14, 0 0 20px #39ff14',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#07070A',
        panel: '#0F1015',
        paper: '#F3EFE6',
        gold: '#C9A24B',
        'gold-soft': '#E4CE8E',
        sapphire: '#1B2440',
        hairline: 'rgba(201,162,75,0.18)',
        spectrum: {
          amber: '#C9A24B',
          copper: '#C97B4B',
          rose: '#C15B6C',
          violet: '#9B6FC9',
          indigo: '#6F7FD9',
          emerald: '#4E9E7B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 40px -8px rgba(201,162,75,0.35)',
      },
    },
  },
  plugins: [],
}

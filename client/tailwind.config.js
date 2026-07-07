/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050B18',
          900: '#0B1E3D',
          800: '#122C56',
          700: '#1B3D73',
        },
        brand: {
          500: '#3B6BF6',
          600: '#1B4FD8',
          700: '#153FAE',
        },
        trust: {
          green: '#16A34A',
          amber: '#F59E0B',
          red: '#DC2626',
        }
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(11, 30, 61, 0.12)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

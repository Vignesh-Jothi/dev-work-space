/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./*.jsx",
    "./components/**/*.jsx",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
      },
      colors: {
        main: 'rgb(var(--bg-main) / <alpha-value>)',
        panel: 'rgb(var(--bg-panel) / <alpha-value>)',
        raised: 'rgb(var(--bg-raised) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        textMain: 'rgb(var(--text-main) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        
        amber: 'rgb(var(--accent-amber) / <alpha-value>)',
        blue: 'rgb(var(--accent-blue) / <alpha-value>)',
        green: 'rgb(var(--accent-green) / <alpha-value>)',
        red: 'rgb(var(--accent-red) / <alpha-value>)',
        purple: 'rgb(var(--accent-purple) / <alpha-value>)',
        cyan: 'rgb(var(--accent-cyan) / <alpha-value>)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

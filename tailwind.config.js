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
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        main: 'rgb(var(--bg-main) / <alpha-value>)',
        panel: 'rgb(var(--bg-panel) / <alpha-value>)',
        raised: 'rgb(var(--bg-raised) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        textMain: 'rgb(var(--text-main) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        red: 'rgb(var(--accent) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        green: 'rgb(var(--accent-green) / <alpha-value>)',
        ochre: 'rgb(var(--accent-ochre) / <alpha-value>)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

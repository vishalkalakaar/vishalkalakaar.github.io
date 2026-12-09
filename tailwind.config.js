/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        a: 'rgb(var(--a) / <alpha-value>)',
        b: 'rgb(var(--b) / <alpha-value>)',
        c: 'rgb(var(--c) / <alpha-value>)',
        d: 'rgb(var(--d) / <alpha-value>)',
        e: 'rgb(var(--e) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
        hand: ['"Caveat Variable"', 'cursive'],
      },
    },
  },
  plugins: [],
}

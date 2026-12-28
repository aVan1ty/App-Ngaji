/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Scheherazade New"', '"Traditional Arabic"', 'serif']
      },
      colors: {
        surface: 'var(--bg-surface)',
        card: 'var(--bg-card)',
        subtle: 'var(--bg-subtle)',
        'ink-primary': 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
        'border-subtle': 'var(--border-subtle)',
        'border-control': 'var(--border-control)',
        emeraldBrand: {
          DEFAULT: 'var(--brand-primary)',
          hover: 'var(--brand-primary-hover)',
          soft: 'var(--brand-soft)',
          ink: 'var(--brand-ink)',
          on: 'var(--brand-on)'
        },
        amberAccent: {
          DEFAULT: 'var(--accent-amber)',
          soft: 'var(--accent-amber-soft)',
          ink: 'var(--accent-amber-ink)'
        },
        danger: {
          DEFAULT: 'var(--danger)',
          soft: 'var(--danger-soft)'
        }
      }
    }
  },
  plugins: []
};

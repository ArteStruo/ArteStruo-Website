import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-elevated': 'var(--bg-elevated)',
        'accent-primary': 'var(--accent-primary)',
        'accent-electric': 'var(--accent-electric)',
        'accent-cyan': 'var(--accent-cyan)',
        silver: 'var(--silver)',
        'text-primary': 'var(--text-primary)',
        'text-muted': 'var(--text-muted)',
        'border-soft': 'var(--border-soft)',
        'border-strong': 'var(--border-strong)',
      },
      fontFamily: {
        display: ['var(--font-sora)', 'sans-serif'],
        accent: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-space-grotesk)', 'monospace'],
      },
      borderRadius: {
        s: '10px',
        m: '18px',
        l: '28px',
      },
      boxShadow: {
        card: 'var(--card-shadow)',
        glow: 'var(--glow)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(.16,.84,.24,1)',
        'brand-soft': 'cubic-bezier(.22,.61,.36,1)',
      },
      keyframes: {
        spin18: { to: { transform: 'rotate(360deg)' } },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        cardFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
      },
      animation: {
        'spin-slow': 'spin18 18s linear infinite',
        bob: 'bob 4.5s ease-in-out infinite',
        'card-float': 'cardFloat 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

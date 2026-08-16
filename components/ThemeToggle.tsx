'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme-provider';

export default function ThemeToggle({ onHero = false }: { onHero?: boolean }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      className={`relative w-[42px] h-[42px] rounded-full border flex items-center justify-center transition-all duration-300 hover:rotate-[-8deg] hover:border-accent-cyan ${
        onHero ? 'border-white/35 text-white' : 'border-border-strong text-text-primary'
      }`}
    >
      <Moon
        className="absolute w-[18px] h-[18px] transition-all duration-500"
        style={{
          opacity: theme === 'dark' ? 1 : 0,
          transform: theme === 'dark' ? 'rotate(0) scale(1)' : 'rotate(90deg) scale(0.5)',
        }}
      />
      <Sun
        className="absolute w-[18px] h-[18px] transition-all duration-500"
        style={{
          opacity: theme === 'light' ? 1 : 0,
          transform: theme === 'light' ? 'rotate(0) scale(1)' : 'rotate(-90deg) scale(0.5)',
        }}
      />
    </button>
  );
}

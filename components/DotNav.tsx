'use client';

import { useEffect, useState } from 'react';
import { navLinks } from '@/lib/data';

export default function DotNav() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.dot))
      .filter((el): el is HTMLElement => Boolean(el));

    function onScroll() {
      let current = sections[0]?.id ?? 'home';
      const y = window.scrollY + window.innerHeight * 0.35;
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) current = sec.id;
      });
      setActive(current);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="hidden md:flex fixed right-[1.6rem] top-1/2 -translate-y-1/2 z-[250] flex-col gap-[0.95rem] p-[1rem_0.85rem] rounded-full backdrop-blur-md"
      style={{
        background: 'color-mix(in srgb, var(--bg-elevated) 62%, transparent)',
        border: '1px solid var(--border-soft)',
        boxShadow: '0 20px 50px -24px rgba(4,10,30,0.4)',
      }}
    >
      {navLinks.map((link) => {
        const isActive = active === link.dot;
        return (
          <a key={link.dot} href={link.href} className="group flex items-center gap-[0.65rem] relative">
            <span
              className="w-2 h-2 rounded-full border-[1.5px] transition-all duration-300 flex-shrink-0"
              style={{
                borderColor: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                background: isActive ? 'var(--accent-primary)' : 'transparent',
                transform: isActive ? 'scale(1.25)' : 'scale(1)',
                boxShadow: isActive ? '0 0 0 4px color-mix(in srgb, var(--accent-primary) 22%, transparent)' : 'none',
              }}
            />
            <span
              className={`font-mono text-[0.68rem] tracking-[0.08em] uppercase whitespace-nowrap overflow-hidden transition-all duration-300 group-hover:opacity-100 group-hover:max-w-[120px] ${
                isActive ? 'opacity-100 max-w-[120px] font-medium' : 'opacity-0 max-w-0'
              }`}
              style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
            >
              {link.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navLinks } from '@/lib/data';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.dot))
      .filter((el): el is HTMLElement => Boolean(el));

    function onScroll() {
      setScrolled(window.scrollY > 40);
      let current = sections[0]?.id ?? 'home';
      const y = window.scrollY + window.innerHeight * 0.35;
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) current = sec.id;
      });
      setActive(current);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-500 border-b ${
          scrolled ? 'py-[0.9rem] border-border-soft' : 'py-[1.5rem] border-transparent'
        }`}
        style={{
          background: scrolled ? 'var(--nav-blur-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'none',
          color: scrolled ? 'var(--text-primary)' : '#fff',
        }}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-[0.65rem]" aria-label="ArteStruo home">
            <span
              className="w-[34px] h-[34px] flex-shrink-0 relative"
              style={{
                filter: scrolled
                  ? undefined
                  : 'drop-shadow(0 0 16px rgba(255,255,255,0.6))',
              }}
            >
              <Image src="/artestruo-logo.png" alt="ArteStruo monogram" fill className="object-contain" />
            </span>
            <span className="font-display font-semibold text-[1.12rem] tracking-[-0.01em]">
              ArteStruo
              <small
                className="block font-mono font-normal text-[0.56rem] tracking-[0.2em] uppercase mt-[1px]"
                style={{ color: scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.68)' }}
              >
                Digital Craftsmen
              </small>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-[2.1rem]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative text-[0.92rem] font-medium py-[0.3rem] transition-colors duration-300"
                    style={{ color: active === link.dot ? (scrolled ? 'var(--text-primary)' : '#fff') : scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.78)' }}
                  >
                    {link.label}
                    <span
                      className="absolute left-0 -bottom-[2px] h-[1.5px] transition-all duration-400"
                      style={{
                        width: active === link.dot ? '100%' : '0%',
                        background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-cyan))',
                      }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle onHero={!scrolled} />
            <a href="#contact" className="btn btn-primary hidden lg:inline-flex">
              <span>
                Start a Project <ArrowRight className="w-4 h-4" />
              </span>
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="lg:hidden w-[42px] h-[42px] rounded-full border flex items-center justify-center"
              style={{ borderColor: scrolled ? 'var(--border-strong)' : 'rgba(255,255,255,0.35)', color: scrolled ? 'var(--text-primary)' : '#fff' }}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`lg:hidden fixed inset-0 z-[180] bg-bg-primary flex flex-col justify-center items-start gap-6 px-5 transition-transform duration-500 ${
          menuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-accent text-[2.2rem] font-medium text-text-primary"
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)} className="btn btn-primary mt-4">
          <span>Start a Project</span>
        </a>
      </div>
    </>
  );
}

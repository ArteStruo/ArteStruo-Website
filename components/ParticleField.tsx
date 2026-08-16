'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/lib/theme-provider';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const reinitRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      canvas.style.display = 'none';
      return;
    }

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;

    function isLight() {
      return themeRef.current === 'light';
    }

    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
    }

    function initParticles() {
      const light = isLight();
      const small = window.innerWidth < 768;
      const density = light ? (small ? 16 : 32) : small ? 26 : 55;
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
    }
    reinitRef.current = initParticles;

    function getColor() {
      return isLight() ? 'rgba(30,63,209,' : 'rgba(56,189,248,';
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      const col = getColor();
      const light = isLight();
      const radius = light ? 3.4 : 1.3;
      const fillAlpha = light ? 0.82 : 0.5;
      const lineAlpha = light ? 0.28 : 0.12;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx!.strokeStyle = col + lineAlpha * (1 - d / 130) + ')';
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.stroke();
          }
        }
        ctx!.fillStyle = col + fillAlpha + ')';
        ctx!.beginPath();
        ctx!.arc(particles[i].x, particles[i].y, radius, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    raf = requestAnimationFrame(draw);

    function handleResize() {
      resize();
      initParticles();
    }
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Re-seed particle density (fewer/larger in light mode) the instant the theme changes.
  useEffect(() => {
    reinitRef.current?.();
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: theme === 'light' ? 0.8 : 0.55 }}
    />
  );
}

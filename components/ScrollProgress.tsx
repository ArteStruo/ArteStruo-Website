'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-[300] pointer-events-none"
      style={{ background: 'color-mix(in srgb, var(--border-strong) 40%, transparent)' }}
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-cyan))',
          boxShadow: '0 0 14px color-mix(in srgb, var(--accent-cyan) 60%, transparent)',
        }}
      />
    </div>
  );
}

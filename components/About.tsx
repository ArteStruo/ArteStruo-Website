'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useTheme } from '@/lib/theme-provider';
import RevealHeading from './RevealHeading';

const LightRays = dynamic(() => import('./LightRays'), { ssr: false });

// Soft blue-white on dark (screen-blended so it glows), a real saturated
// blue on light (multiply-blended so it reads as color, not a wash toward white).
const RAYS_COLOR_DARK = '#BFE3FF';
const RAYS_COLOR_LIGHT = '#2555E0';

export default function About() {
  const { theme } = useTheme();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-[clamp(6rem,10vw,9rem)]"
      style={{
        background: `radial-gradient(50% 60% at 90% 10%, var(--ambient-2) 0%, transparent 70%),
                     radial-gradient(45% 55% at 0% 100%, var(--ambient-3) 0%, transparent 70%),
                     var(--bg-secondary)`,
        borderBlock: '1px solid var(--border-soft)',
      }}
    >
      <div className="grad-sweep" style={{ opacity: 0.5 }} />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          mixBlendMode: theme === 'light' ? 'multiply' : 'screen',
          opacity: theme === 'light' ? 0.4 : 0.55,
        }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor={theme === 'light' ? RAYS_COLOR_LIGHT : RAYS_COLOR_DARK}
          raysSpeed={0.7}
          lightSpread={0.55}
          rayLength={3}
          pulsating={false}
          fadeDistance={1.0}
          saturation={2.0}
          followMouse
          mouseInfluence={0.12}
          noiseAmount={0}
          distortion={0}
        />
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
        >
          <p className="eyebrow">
            <span className="eyebrow-num">06</span> The Studio
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.15]">
            We transform ideas into digital products through design, technology, and strategy.
          </RevealHeading>
          <p className="mt-5 text-text-muted text-[1.05rem]">
            ArteStruo exists at the intersection of craft and code — where a website isn&rsquo;t just built, it&rsquo;s
            composed. We work end to end: strategy, interface, engineering, and the systems that keep it running
            long after launch.
          </p>
          <p
            className="mt-9 pl-5 font-accent italic text-[1.1rem] text-text-muted"
            style={{ borderLeft: '2px solid var(--accent-primary)' }}
          >
            &ldquo;Your vision. Our code.&rdquo; — that&rsquo;s the whole philosophy, really. We just try to live up to
            it on every project.
          </p>
        </motion.div>

        <div className="relative h-[340px]" aria-hidden="true">
          <div className="fragment absolute" style={{ top: '5%', left: '10%', width: 230, height: 150 }}>
            <div className="frag-top">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
            <div className="frag-body">
              <div className="bar accent" style={{ width: '55%' }} />
              <div className="bar" style={{ width: '80%' }} />
              <div className="bar" style={{ width: '65%' }} />
            </div>
          </div>
          <div
            className="fragment absolute"
            style={{ bottom: '2%', right: '8%', width: 100, height: 190, borderRadius: 24 }}
          >
            <div className="frag-top">
              <span className="dot" />
            </div>
            <div className="frag-body">
              <div className="chip" />
              <div className="bar" style={{ width: '85%' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

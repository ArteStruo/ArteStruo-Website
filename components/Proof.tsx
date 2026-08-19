'use client';

import { motion } from 'framer-motion';
import { pillars } from '@/lib/data';
import RevealHeading from './RevealHeading';
import CountUp from './CountUp';

const STATS = [
  { count: 180, suffix: '+', label: 'Projects Delivered' },
  { count: 98, suffix: '%', label: 'Client Satisfaction' },
  { count: 9, suffix: '+', label: 'Industries Served' },
];

export default function Proof() {
  return (
    <section
      className="py-[clamp(5rem,8vw,7rem)]"
      style={{
        background: `radial-gradient(50% 60% at 85% 0%, var(--ambient-2) 0%, transparent 70%),
                     radial-gradient(45% 55% at 5% 100%, var(--ambient-1) 0%, transparent 70%),
                     var(--bg-secondary)`,
        borderBlock: '1px solid var(--border-soft)',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
          className="max-w-[640px] mb-12"
        >
          <p className="eyebrow">
            <span className="eyebrow-num">03</span> Why Teams Choose Us
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)]">
            Built on trust, not just deliverables.
          </RevealHeading>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-14 pb-14" style={{ borderBottom: '1px solid var(--border-soft)' }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 0.84, 0.24, 1] }}
              className="text-center sm:text-left"
            >
              <div
                className="font-mono font-semibold text-[clamp(2.6rem,5vw,4rem)]"
                style={{
                  fontVariantNumeric: 'tabular-nums',
                  background: 'linear-gradient(120deg, var(--accent-primary), var(--accent-cyan))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                <CountUp end={s.count} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-text-muted text-[0.92rem] tracking-[0.03em]">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 0.84, 0.24, 1] }}
              whileHover={{ y: -6 }}
              className="p-7 rounded-[18px] transition-colors duration-300"
              style={{ border: '1px solid var(--border-soft)', background: 'var(--bg-primary)' }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[26px] h-[26px] mb-4"
                dangerouslySetInnerHTML={{ __html: p.icon }}
              />
              <h4 className="font-body text-[1.05rem] font-semibold">{p.title}</h4>
              <p className="mt-2 text-text-muted text-[0.92rem]">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
'use client';

import { motion } from 'framer-motion';
import { processSteps } from '@/lib/data';
import RevealHeading from './RevealHeading';

export default function Process() {
  return (
    <section id="process" className="py-[clamp(6rem,10vw,9rem)]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
          className="max-w-[720px] mb-10"
        >
          <p className="eyebrow">
            <span className="eyebrow-num">02</span> How We Work
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
            Four stages. No shortcuts.
          </RevealHeading>
          <p className="mt-4 text-text-muted max-w-[52ch]">
            The same process, every project — because consistency is what makes craft repeatable instead of
            accidental.
          </p>
        </motion.div>

        <div className="relative mt-12 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-10">
          <div
            className="hidden md:block absolute top-[26px] left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, var(--border-strong) 10%, var(--border-strong) 90%, transparent)' }}
          />
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 0.84, 0.24, 1] }}
              className="relative z-[1] group"
            >
              <div
                className="w-[52px] h-[52px] rounded-full flex items-center justify-center font-mono font-semibold text-[0.95rem] mb-6 transition-all duration-300 group-hover:scale-105"
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-soft)',
                  color: 'var(--accent-primary)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {step.num}
              </div>
              <h3 className="text-[1.2rem] font-semibold">{step.title}</h3>
              <p className="mt-2 text-text-muted text-[0.94rem] max-w-[34ch]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

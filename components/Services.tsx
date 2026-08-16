'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { services, serviceGroups } from '@/lib/data';
import RevealHeading from './RevealHeading';

export default function Services() {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? services : services.filter((s) => s.group === filter);

  return (
    <section id="services" className="py-[clamp(6rem,10vw,9rem)]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
          className="max-w-[720px] mb-10"
        >
          <p className="eyebrow">
            <span className="eyebrow-num">01</span> What We Build
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
            Eleven crafts, one studio.
          </RevealHeading>
          <p className="mt-4 text-text-muted max-w-[52ch]">
            From first sketch to shipped system — every service below is handled in-house, end to end, by the same
            team that designs it. Filter by category or just browse.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-[0.65rem] mb-10">
          {serviceGroups.map((group) => (
            <button
              key={group}
              onClick={() => setFilter(group)}
              className="font-mono text-[0.78rem] tracking-[0.04em] px-[1.15rem] py-[0.55rem] rounded-full transition-all duration-300 hover:-translate-y-[2px]"
              style={{
                border: `1px solid ${filter === group ? 'var(--accent-primary)' : 'var(--border-soft)'}`,
                background: filter === group ? 'var(--accent-primary)' : 'transparent',
                color: filter === group ? '#fff' : 'var(--text-muted)',
              }}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((s, i) => (
            <motion.div
              key={s.title}
              layout
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.06, ease: [0.16, 0.84, 0.24, 1] }}
              whileHover={{ y: -6 }}
              className="card-surface relative p-[clamp(1.6rem,2.6vw,2.1rem)] flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="w-14 h-14 rounded-[15px] flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-soft)' }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6"
                    dangerouslySetInnerHTML={{ __html: s.icon }}
                  />
                </div>
                <div className="font-mono text-[1.3rem] font-medium" style={{ color: 'var(--border-strong)', fontVariantNumeric: 'tabular-nums' }}>
                  /{s.tag}
                </div>
              </div>
              <div>
                <p className="eyebrow text-[0.68rem]">{s.group}</p>
                <h3 className="mt-1 text-[1.2rem] font-semibold leading-tight">{s.title}</h3>
                <p className="mt-2 text-text-muted text-[0.92rem] leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

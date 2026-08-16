'use client';

import { motion } from 'framer-motion';

export default function Connector() {
  return (
    <div className="connector flex justify-center py-2 pb-12" aria-hidden="true">
      <svg viewBox="0 0 120 28">
        <defs>
          <linearGradient id="threadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary)" />
            <stop offset="100%" stopColor="var(--accent-cyan)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M2,14 C25,2 35,26 60,14 C85,2 95,26 118,14"
          initial={{ pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.16, 0.84, 0.24, 1] }}
        />
      </svg>
    </div>
  );
}

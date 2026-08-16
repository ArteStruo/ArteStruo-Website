'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [showImg, setShowImg] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setShowImg(true);
      setHidden(true);
      return;
    }
    const imgTimer = setTimeout(() => setShowImg(true), 1350);
    const hideTimer = setTimeout(() => setHidden(true), 2200);
    return () => {
      clearTimeout(imgTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[999] flex items-center justify-center transition-opacity duration-700"
      style={{
        background: 'var(--bg-primary)',
        opacity: hidden ? 0 : 1,
        visibility: hidden ? 'hidden' : 'visible',
        pointerEvents: hidden ? 'none' : 'auto',
      }}
    >
      <div className="relative w-16 h-16">
        <motion.svg
          viewBox="0 0 64 64"
          fill="none"
          className="absolute inset-0 w-full h-full"
          style={{ overflow: 'visible' }}
          animate={{ opacity: showImg ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.path
            d="M32 6 L52 56 M32 6 L12 56"
            stroke="var(--accent-primary)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 7px rgba(76,200,250,0.55))' }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, ease: [0.16, 0.84, 0.24, 1] }}
          />
          <motion.path
            d="M44 24 C44 18 36 16 30 18 C24 20 22 26 28 29 C34 32 40 34 38 42 C36 48 28 48 24 44"
            stroke="var(--accent-cyan)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 7px rgba(76,200,250,0.55))' }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 0.32, ease: [0.16, 0.84, 0.24, 1] }}
          />
        </motion.svg>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: showImg ? 1 : 0, scale: showImg ? 1 : 0.92 }}
          transition={{ duration: 0.7, ease: [0.16, 0.84, 0.24, 1] }}
        >
          <Image src="/artestruo-logo.png" alt="" fill className="object-contain" />
        </motion.div>
      </div>
    </div>
  );
}

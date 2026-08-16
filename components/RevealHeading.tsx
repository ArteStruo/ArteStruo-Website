'use client';

import { motion } from 'framer-motion';
import type { CSSProperties, ElementType } from 'react';

interface RevealHeadingProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: string;
}

/**
 * Splits text into words, each masked inside an overflow-hidden span, and
 * animates them up into place with a slight stagger as the heading scrolls
 * into view — instead of a flat opacity/translate fade on the whole block.
 */
export default function RevealHeading({ as: Tag = 'h2', className = '', style, children }: RevealHeadingProps) {
  const words = children.split(' ');

  return (
    <Tag className={className} style={style}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] mb-[-0.1em] align-top">
          <motion.span
            className="inline-block"
            initial={{ y: '112%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: [0.16, 0.84, 0.24, 1], delay: i * 0.045 }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
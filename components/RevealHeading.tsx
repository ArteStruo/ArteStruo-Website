'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ElementType } from 'react';

interface RevealHeadingProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: string;
}

export default function RevealHeading({
  as: Tag = 'h2',
  className = '',
  style,
  children,
}: RevealHeadingProps) {
  const reduce = useReducedMotion();
  const words = children.split(' ');

  return (
    <Tag className={className} style={style}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-top"
          style={{
            paddingBottom: '0.08em',
            marginBottom: '-0.08em',
          }}
        >
          <motion.span
            className="inline-block"
            initial={
              reduce
                ? { y: '0%', opacity: 1 }
                : { y: '110%', opacity: 0 }
            }
            whileInView={{
              y: '0%',
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration: 0.65,
                    ease: [0.16, 0.84, 0.24, 1],
                    delay: i * 0.035,
                  }
            }
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
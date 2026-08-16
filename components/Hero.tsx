'use client';

import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
  Smartphone,
} from 'lucide-react';
import CountUp from './CountUp';

const WORDS = [
  'Websites',
  'Applications',
  'Platforms',
  'Experiences',
];

function useRotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setVisible(false);

      window.setTimeout(() => {
        setIndex((current) => (current + 1) % WORDS.length);
        setVisible(true);
      }, 350);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  return {
    word: WORDS[index],
    visible,
  };
}

/* -------------------------------------------------------------------------- */
/* Hero Visual                                                                */
/* -------------------------------------------------------------------------- */

function HeroVisual() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 22,
    mass: 0.5,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 22,
    mass: 0.5,
  });

  const rotateX = useTransform(smoothY, [-300, 300], [7, -7]);
  const rotateY = useTransform(smoothX, [-300, 300], [-7, 7]);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      event.clientX -
      (rect.left + rect.width / 2);

    const y =
      event.clientY -
      (rect.top + rect.height / 2);

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative w-full h-[clamp(400px,46vw,590px)] flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Ambient glow                                                       */}
      {/* ------------------------------------------------------------------ */}

      <motion.div
        className="absolute w-[65%] aspect-square rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0.08) 42%, transparent 72%)',
          filter: 'blur(45px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.55, 0.85, 0.55],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Main composition                                                   */}
      {/* ------------------------------------------------------------------ */}

      <motion.div
        className="relative w-[min(500px,92%)] aspect-square"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
        }}
      >
        {/* -------------------------------------------------------------- */}
        {/* Outer orbit                                                     */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          className="absolute inset-[2%] rounded-full"
          style={{
            border:
              '1px solid rgba(96,165,250,0.22)',
            transform: 'rotateX(68deg)',
          }}
          animate={{
            rotateZ: 360,
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* -------------------------------------------------------------- */}
        {/* Inner orbit                                                     */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          className="absolute inset-[13%] rounded-full"
          style={{
            border:
              '1px solid rgba(59,130,246,0.28)',
            transform:
              'rotateX(68deg) rotateY(16deg)',
          }}
          animate={{
            rotateZ: -360,
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* -------------------------------------------------------------- */}
        {/* Vertical orbit                                                  */}
        {/* -------------------------------------------------------------- */}

        <motion.div
          className="absolute inset-[18%] rounded-full"
          style={{
            border:
              '1px dashed rgba(147,197,253,0.18)',
            transform: 'rotateY(70deg)',
          }}
          animate={{
            rotateZ: 360,
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* -------------------------------------------------------------- */}
        {/* Orbit particles                                                 */}
        {/* -------------------------------------------------------------- */}

        <motion.span
          className="absolute w-2.5 h-2.5 rounded-full bg-blue-300"
          style={{
            top: '7%',
            left: '48%',
            boxShadow:
              '0 0 22px rgba(96,165,250,0.95)',
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.55, 1, 0.55],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.span
          className="absolute w-2 h-2 rounded-full bg-blue-400"
          style={{
            right: '8%',
            top: '44%',
            boxShadow:
              '0 0 18px rgba(59,130,246,0.9)',
          }}
          animate={{
            x: [0, 9, 0],
            y: [0, -7, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />

        <motion.span
          className="absolute w-2.5 h-2.5 rounded-full bg-sky-200"
          style={{
            left: '12%',
            bottom: '25%',
            boxShadow:
              '0 0 20px rgba(125,211,252,0.8)',
          }}
          animate={{
            x: [0, -8, 0],
            y: [0, 10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* ---------------------------------------------------------------- */}
        {/* Connection paths                                                 */}
        {/* ---------------------------------------------------------------- */}

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 500 500"
          fill="none"
        >
          <motion.path
            d="M72 330 C150 210 180 155 250 250 C315 340 360 330 425 170"
            stroke="rgba(96,165,250,0.30)"
            strokeWidth="1"
            strokeDasharray="5 8"
            animate={{
              strokeDashoffset: [0, -80],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.path
            d="M85 135 C175 190 190 340 270 300 C350 260 360 145 420 110"
            stroke="rgba(147,197,253,0.18)"
            strokeWidth="1"
            strokeDasharray="4 10"
            animate={{
              strokeDashoffset: [0, 100],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <motion.circle
            cx="250"
            cy="250"
            r="108"
            stroke="rgba(59,130,246,0.10)"
            strokeWidth="1"
            strokeDasharray="2 10"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              transformOrigin: '250px 250px',
            }}
          />
        </svg>

        {/* ---------------------------------------------------------------- */}
        {/* Floating Build fragment                                          */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="absolute left-[2%] top-[27%] w-[118px] p-3 rounded-2xl"
          style={{
            background:
              'rgba(8,18,38,0.62)',
            border:
              '1px solid rgba(147,197,253,0.18)',
            backdropFilter: 'blur(16px)',
            boxShadow:
              '0 20px 50px rgba(0,0,0,0.25)',
          }}
          animate={{
            y: [0, -9, 0],
            rotate: [-2, 0, -2],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-3.5 h-3.5 text-blue-300" />

            <span className="text-[9px] uppercase tracking-[0.16em] text-white/50">
              Build
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="h-1.5 rounded-full bg-blue-400/70 w-[72%]" />
            <div className="h-1.5 rounded-full bg-white/10 w-[88%]" />
            <div className="h-1.5 rounded-full bg-white/10 w-[56%]" />
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Floating Design fragment                                         */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="absolute right-[2%] top-[21%] w-[128px] p-3 rounded-2xl"
          style={{
            background:
              'rgba(8,18,38,0.62)',
            border:
              '1px solid rgba(147,197,253,0.18)',
            backdropFilter: 'blur(16px)',
            boxShadow:
              '0 20px 50px rgba(0,0,0,0.25)',
          }}
          animate={{
            y: [0, 10, 0],
            rotate: [2, 0, 2],
          }}
          transition={{
            duration: 6.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.6,
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Layers3 className="w-3.5 h-3.5 text-blue-300" />

              <span className="text-[9px] uppercase tracking-[0.16em] text-white/50">
                Design
              </span>
            </div>

            <Sparkles className="w-3 h-3 text-blue-300" />
          </div>

          <div className="flex items-end gap-1.5 h-10">
            {[35, 52, 42, 75, 58, 90].map(
              (height, index) => (
                <motion.span
                  key={index}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600 to-blue-300"
                  style={{
                    height: `${height}%`,
                  }}
                  animate={{
                    height: [
                      `${height}%`,
                      `${Math.max(
                        25,
                        height - 18
                      )}%`,
                      `${height}%`,
                    ],
                  }}
                  transition={{
                    duration:
                      2.5 + index * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.08,
                  }}
                />
              )
            )}
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Floating Experience fragment                                    */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="absolute left-[8%] bottom-[12%] w-[126px] p-3 rounded-2xl"
          style={{
            background:
              'rgba(8,18,38,0.62)',
            border:
              '1px solid rgba(147,197,253,0.18)',
            backdropFilter: 'blur(16px)',
            boxShadow:
              '0 20px 50px rgba(0,0,0,0.25)',
          }}
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-3.5 h-3.5 text-blue-300" />

            <span className="text-[9px] uppercase tracking-[0.16em] text-white/50">
              Experience
            </span>
          </div>

          <div className="text-white text-xs font-medium">
            Mobile + Web
          </div>

          <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-blue-400"
              animate={{
                width: [
                  '35%',
                  '88%',
                  '55%',
                  '92%',
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Central ArteStruo object                                         */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div
            className="relative w-[190px] h-[190px] md:w-[220px] md:h-[220px] rounded-full flex items-center justify-center"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, rgba(59,130,246,0.38), rgba(7,15,31,0.96) 62%)',
              border:
                '1px solid rgba(147,197,253,0.30)',
              boxShadow:
                '0 0 90px rgba(37,99,235,0.24), inset 0 0 55px rgba(59,130,246,0.08)',
            }}
          >
            {/* Core light */}
            <motion.div
              className="absolute inset-[18%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(59,130,246,0.32), transparent 68%)',
                filter: 'blur(18px)',
              }}
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.55, 0.9, 0.55],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Rotating mark */}
            <motion.div
              className="relative w-14 h-14"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <div
                className="absolute inset-0 rounded-[17px]"
                style={{
                  border:
                    '1px solid rgba(147,197,253,0.65)',
                }}
              />

              <div
                className="absolute inset-[9px] rounded-[10px]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(37,99,235,0.75), rgba(147,197,253,0.18))',
                  border:
                    '1px solid rgba(191,219,254,0.3)',
                }}
              />

              <div
                className="absolute inset-[18px] rounded-full"
                style={{
                  background: '#93C5FD',
                  boxShadow:
                    '0 0 20px rgba(147,197,253,0.8)',
                }}
              />
            </motion.div>

            {/* Core label */}
            <div className="absolute bottom-[24%] flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/55">
                ArteStruo
              </span>

              <span className="mt-1 text-[8px] uppercase tracking-[0.20em] text-blue-300/75">
                Digital Craft
              </span>
            </div>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Floating arrow                                                    */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="absolute right-[15%] bottom-[13%] w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background:
              'rgba(8,18,38,0.80)',
            border:
              '1px solid rgba(147,197,253,0.26)',
            backdropFilter: 'blur(14px)',
            boxShadow:
              '0 15px 40px rgba(0,0,0,0.28)',
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ArrowUpRight className="w-4 h-4 text-blue-300" />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export default function Hero() {
  const { word, visible } = useRotatingWord();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Background                                                         */}
      {/* ------------------------------------------------------------------ */}

      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Main dark background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #05070D 0%, #07101F 48%, #05070D 100%)',
          }}
        />

        {/* Blue atmosphere */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(
                55% 50% at 8% 10%,
                rgba(37,99,235,0.18),
                transparent 68%
              ),
              radial-gradient(
                45% 50% at 92% 18%,
                rgba(37,99,235,0.12),
                transparent 70%
              ),
              radial-gradient(
                60% 50% at 50% 100%,
                rgba(30,64,175,0.13),
                transparent 72%
              )
            `,
          }}
        />

        {/* Subtle moving atmosphere */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 460,
            height: 460,
            top: '-18%',
            right: '-12%',
            background:
              'radial-gradient(circle, rgba(37,99,235,0.16), transparent 70%)',
            filter: 'blur(75px)',
          }}
          animate={{
            x: [0, -35, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="absolute rounded-full"
          style={{
            width: 420,
            height: 420,
            bottom: '-20%',
            left: '-12%',
            background:
              'radial-gradient(circle, rgba(59,130,246,0.10), transparent 70%)',
            filter: 'blur(80px)',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(148,163,184,0.8) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(148,163,184,0.8) 1px,
                transparent 1px
              )
            `,
            backgroundSize:
              '80px 80px',
            maskImage:
              'radial-gradient(ellipse at center, black 0%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 0%, transparent 72%)',
          }}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Main content                                                       */}
      {/* ------------------------------------------------------------------ */}

      <div className="max-w-[1320px] mx-auto px-5 md:px-8 relative z-[2] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-2 items-center">
          {/* ---------------------------------------------------------------- */}
          {/* Copy                                                             */}
          {/* ---------------------------------------------------------------- */}

          <div className="max-w-[700px]">
            <motion.div
              initial={{
                opacity: 0,
                y: 16,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.72rem] tracking-[0.12em] uppercase font-mono"
              style={{
                background:
                  'rgba(37,99,235,0.07)',
                border:
                  '1px solid rgba(96,165,250,0.20)',
                color:
                  'rgba(191,219,254,0.82)',
                backdropFilter:
                  'blur(12px)',
              }}
            >
              <span
                className="w-[7px] h-[7px] rounded-full"
                style={{
                  background: '#60A5FA',
                  boxShadow:
                    '0 0 12px rgba(96,165,250,0.9)',
                }}
              />

              Ideas · Design · Code · Grow
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 28,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="mt-6 text-white font-display font-bold leading-[0.96] text-[clamp(3rem,6.4vw,5.75rem)] tracking-[-0.055em]"
            >
              Crafting Digital
              <br />

              Experiences
              <br />

              <span className="text-white/70">
                that feel like{' '}
              </span>

              <span
                className="font-accent italic font-medium inline-block transition-all duration-[400ms]"
                style={{
                  color: '#60A5FA',
                  opacity: visible
                    ? 1
                    : 0,
                  filter: visible
                    ? 'blur(0)'
                    : 'blur(8px)',
                }}
              >
                {word}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.35,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="mt-7 text-[1.05rem] md:text-[1.12rem] leading-[1.7] max-w-[52ch]"
              style={{
                color:
                  'rgba(226,232,240,0.66)',
              }}
            >
              Crafting digital experiences that
              inspire confidence, strengthen
              brands, and drive growth — built by
              a studio that treats every product
              like a craft.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="btn btn-primary"
              >
                <span>
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#projects"
                className="btn"
                style={{
                  border:
                    '1px solid rgba(148,163,184,0.24)',
                  color: '#E2E8F0',
                  background:
                    'rgba(255,255,255,0.025)',
                  backdropFilter:
                    'blur(10px)',
                }}
              >
                <span>
                  See Our Work
                </span>
              </a>
            </motion.div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Interactive visual                                                */}
          {/* ---------------------------------------------------------------- */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.16, 0.84, 0.24, 1],
            }}
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Statistics                                                       */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          initial={{
            opacity: 0,
            y: 22,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 0.84, 0.24, 1],
          }}
          className="relative z-[2] mt-10 md:mt-4 mx-auto w-fit max-w-full"
        >
          <div
            className="flex flex-wrap justify-center items-center gap-y-5 rounded-[24px] px-5 md:px-8 py-5"
            style={{
              background:
                'rgba(8,18,38,0.42)',
              border:
                '1px solid rgba(148,163,184,0.14)',
              backdropFilter:
                'blur(18px)',
              boxShadow:
                '0 20px 60px rgba(0,0,0,0.16)',
            }}
          >
            {[
              {
                count: 180,
                suffix: '+',
                label: 'Projects Delivered',
              },
              {
                count: 98,
                suffix: '%',
                label: 'Client Satisfaction',
              },
              {
                count: 9,
                suffix: '+',
                label: 'Industries Served',
              },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="flex items-center"
              >
                {index > 0 && (
                  <div
                    className="hidden sm:block h-10 w-px mx-5 md:mx-8"
                    style={{
                      background:
                        'rgba(148,163,184,0.14)',
                    }}
                  />
                )}

                <div className="text-center sm:text-left">
                  <div
                    className="font-mono font-semibold text-[clamp(1.45rem,2.5vw,2rem)] text-white"
                    style={{
                      fontVariantNumeric:
                        'tabular-nums',
                    }}
                  >
                    <CountUp
                      end={stat.count}
                      suffix={stat.suffix}
                    />
                  </div>

                  <div
                    className="text-[0.72rem] md:text-[0.78rem] mt-1"
                    style={{
                      color:
                        'rgba(226,232,240,0.50)',
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/* Scroll indicator                                                 */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.4,
            duration: 0.8,
          }}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
            Scroll
          </span>

          <motion.div
            className="w-px h-10 bg-gradient-to-b from-blue-400/70 to-transparent"
            animate={{
              scaleY: [0.5, 1, 0.5],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Globe2,
  PenTool,
  Rocket,
} from 'lucide-react';

const WORDS = ['business.', 'brand.', 'platform.', 'future.'];

const TRUSTED_BY = [
  { name: 'Lidan Music' },
  { name: 'Ceylon Curry Pot' },
];

// The dark, atmospheric scene this hero renders is intentionally independent
// of the site's light/dark toggle (same idea as the "Craft" WebGL section) —
// hardcoded here rather than pulled from theme tokens so it never washes out
// in light mode.
const SCENE_BG = '#060912';

function useRotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setIndex((i) => (i + 1) % WORDS.length);
        setVisible(true);
      }, 350);
    }, 2800);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return {
    word: WORDS[index],
    visible,
  };
}

/* -------------------------------------------------------------------------- */
/* Floating glass card                                                        */
/* -------------------------------------------------------------------------- */

function FloatingCard({
  icon,
  title,
  description,
  position,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  position: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute ${position} z-30`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 0.84, 0.24, 1],
      }}
    >
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="w-[150px] md:w-[170px] rounded-2xl p-4"
        style={{
          background:
            'linear-gradient(145deg, rgba(19,27,50,0.88), rgba(7,11,24,0.72))',
          border: '1px solid rgba(126,157,255,0.22)',
          boxShadow:
            '0 25px 70px -25px rgba(35,70,180,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background:
                'linear-gradient(135deg, rgba(58,111,255,0.22), rgba(113,78,255,0.16))',
              border: '1px solid rgba(103,140,255,0.22)',
            }}
          >
            {icon}
          </div>

          <span
            className="text-[0.7rem] font-medium"
            style={{ color: '#F4F7FF' }}
          >
            {title}
          </span>
        </div>

        <p
          className="mt-3 text-[0.68rem] leading-relaxed"
          style={{ color: 'rgba(190,201,224,0.68)' }}
        >
          {description}
        </p>

        <div
          className="mt-3 h-[2px] rounded-full overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.08)',
          }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              width: shouldReduceMotion ? '62%' : '68%',
              background:
                'linear-gradient(90deg, #3B7BFF, #7168FF)',
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : { width: ['45%', '78%', '58%', '72%'] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Laptop                                                                     */
/* -------------------------------------------------------------------------- */

function LaptopVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Large atmospheric glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '78%',
          aspectRatio: '1',
          background:
            'radial-gradient(circle, rgba(71,82,255,0.32) 0%, rgba(42,74,220,0.12) 38%, transparent 70%)',
          filter: 'blur(20px)',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.65, 0.9, 0.65] }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Huge glowing arc */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '88%',
          aspectRatio: '1',
          border: '1px solid rgba(92,105,255,0.2)',
          boxShadow:
            '0 0 80px rgba(65,74,255,0.08), inset 0 0 80px rgba(65,74,255,0.04)',
        }}
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: '67%',
          aspectRatio: '1',
          border: '1px solid rgba(101,119,255,0.18)',
        }}
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Orbital dots */}
      <motion.div
        className="absolute w-3 h-3 rounded-full"
        style={{
          top: '16%',
          right: '21%',
          background: '#7186FF',
          boxShadow: '0 0 20px #5A6FFF',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -10, 0], opacity: [0.55, 1, 0.55] }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute w-2 h-2 rounded-full"
        style={{
          left: '16%',
          top: '45%',
          background: '#4CC8FA',
          boxShadow: '0 0 18px #4CC8FA',
        }}
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.5, 1] }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      {/* Laptop assembly */}
      <motion.div
        className="relative z-10 w-[72%] max-w-[570px]"
        initial={{
          opacity: 0,
          y: 40,
          rotateX: 8,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateX: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.1,
          ease: [0.16, 0.84, 0.24, 1],
        }}
        style={{
          perspective: '1200px',
        }}
      >
        {/* Laptop screen */}
        <motion.div
          className="relative mx-auto rounded-[14px] p-[7px]"
          style={{
            width: '100%',
            aspectRatio: '16 / 10',
            background:
              'linear-gradient(145deg, #30384A, #0C101A 55%, #242B3B)',
            border: '1px solid rgba(255,255,255,0.13)',
            boxShadow:
              '0 35px 80px -25px rgba(0,0,0,0.9), 0 0 70px rgba(57,86,255,0.18)',
            // perspective lives here as its own property; rotateX is a motion
            // value below instead of baked into a static transform string,
            // since framer-motion owns `transform` on animated elements and
            // would otherwise silently drop a hand-written one.
            perspective: 1000,
          }}
          initial={{ rotateX: 3 }}
          animate={
            shouldReduceMotion
              ? { rotateX: 3 }
              : { y: [0, -4, 0], rotateX: 3 }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Camera */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[3px] w-8 h-[3px] rounded-full"
            style={{
              background: '#060810',
            }}
          />

          {/* Browser screen */}
          <div
            className="relative w-full h-full overflow-hidden rounded-[9px]"
            style={{
              background:
                'linear-gradient(145deg, #0C1222 0%, #080D19 100%)',
            }}
          >
            {/* Browser header */}
            <div
              className="h-[12%] flex items-center px-3 md:px-5 gap-2"
              style={{
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.015)',
              }}
            >
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              </div>

              <div
                className="ml-auto flex gap-3 text-[5px] md:text-[7px]"
                style={{
                  color: 'rgba(255,255,255,0.45)',
                }}
              >
                <span>Home</span>
                <span>Work</span>
                <span>About</span>
                <span>Contact</span>
              </div>
            </div>

            {/* Website content */}
            <div className="relative h-[88%] p-[8%]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 75% 40%, rgba(62,91,255,0.25), transparent 38%)',
                }}
              />

              <div className="relative z-10">
                <div
                  className="text-[6px] md:text-[8px] uppercase tracking-[0.25em]"
                  style={{
                    color: '#6689FF',
                  }}
                >
                  Digital Experience
                </div>

                <div
                  className="mt-2 text-[17px] md:text-[27px] font-semibold leading-[0.95]"
                  style={{
                    color: '#F8FAFF',
                    letterSpacing: '-0.05em',
                  }}
                >
                  Bold ideas.
                  <br />
                  Digital impact.
                </div>

                <div
                  className="mt-3 w-[55%] text-[5px] md:text-[7px] leading-relaxed"
                  style={{
                    color: 'rgba(210,220,240,0.55)',
                  }}
                >
                  Beautiful digital products designed to help ambitious
                  businesses move forward.
                </div>

                <div
                  className="mt-4 w-16 md:w-20 h-5 md:h-6 rounded-full flex items-center justify-center text-[5px] md:text-[6px]"
                  style={{
                    background:
                      'linear-gradient(90deg, #3D6EFF, #6558FF)',
                    color: '#fff',
                  }}
                >
                  Explore Project
                </div>
              </div>

              {/* Fake visual on website */}
              <div
                className="absolute right-[8%] bottom-[10%] w-[37%] h-[54%] rounded-lg"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(64,93,255,0.25), rgba(20,27,55,0.65))',
                  border: '1px solid rgba(119,140,255,0.2)',
                  transform: 'rotate(-5deg)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
                }}
              >
                <div
                  className="absolute w-[60%] h-[60%] rounded-full"
                  style={{
                    top: '20%',
                    left: '20%',
                    background:
                      'radial-gradient(circle, rgba(92,113,255,0.8), transparent 70%)',
                    filter: 'blur(10px)',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Laptop keyboard/base */}
        <div
          className="relative mx-auto -mt-[1px]"
          style={{
            width: '108%',
            left: '-4%',
            height: '22px',
            background:
              'linear-gradient(180deg, #4A5160 0%, #171C27 42%, #080B12 100%)',
            borderRadius: '0 0 14px 14px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 35px rgba(0,0,0,0.55)',
            transform: 'perspective(500px) rotateX(-8deg)',
          }}
        >
          <div
            className="absolute left-1/2 -translate-x-1/2 top-2 w-[18%] h-[7px] rounded-full"
            style={{
              background: 'rgba(255,255,255,0.07)',
            }}
          />
        </div>

        {/* Base shadow */}
        <div
          className="mx-auto mt-3 rounded-full"
          style={{
            width: '105%',
            height: '14px',
            background:
              'radial-gradient(ellipse, rgba(48,75,255,0.32), transparent 70%)',
            filter: 'blur(8px)',
          }}
        />
      </motion.div>

      {/* Floating cards */}
      <FloatingCard
        icon={<BarChart3 className="w-4 h-4 text-[#7792FF]" />}
        title="Strategy"
        description="Research. Analyze. Plan the right path."
        position="left-[1%] top-[24%]"
        delay={0.35}
      />

      <FloatingCard
        icon={<PenTool className="w-4 h-4 text-[#7792FF]" />}
        title="Design"
        description="Clean. Modern. User focused."
        position="right-[0%] top-[17%]"
        delay={0.5}
      />

      <FloatingCard
        icon={<Code2 className="w-4 h-4 text-[#7792FF]" />}
        title="Clean Code"
        description="Scalable. Fast. Built to perform."
        position="left-[5%] bottom-[16%]"
        delay={0.65}
      />

      <FloatingCard
        icon={<Rocket className="w-4 h-4 text-[#7792FF]" />}
        title="Launch"
        description="Test. Optimize. Go live."
        position="right-[2%] bottom-[15%]"
        delay={0.8}
      />

      {/* Small floating icons */}
      <motion.div
        className="absolute z-30 right-[39%] top-[10%] w-12 h-12 rounded-xl flex items-center justify-center"
        style={{
          background: 'rgba(14,21,39,0.85)',
          border: '1px solid rgba(120,150,255,0.25)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          backdropFilter: 'blur(12px)',
        }}
        animate={
          shouldReduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 2, 0] }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Globe2 className="w-5 h-5 text-[#7792FF]" />
      </motion.div>

      <motion.div
        className="absolute z-30 right-[27%] bottom-[12%] w-12 h-12 rounded-xl flex items-center justify-center"
        style={{
          background: 'rgba(14,21,39,0.9)',
          border: '1px solid rgba(120,150,255,0.25)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          backdropFilter: 'blur(12px)',
        }}
        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      >
        <BarChart3 className="w-5 h-5 text-[#6B8BFF]" />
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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16"
      style={{
        background: `radial-gradient(circle at 75% 35%, rgba(30,42,110,0.16), transparent 35%), ${SCENE_BG}`,
      }}
    >
      {/* Background atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Right blue glow */}
        <div
          className="absolute"
          style={{
            width: '65%',
            height: '80%',
            right: '-12%',
            top: '0%',
            background:
              'radial-gradient(circle, rgba(48,72,220,0.22) 0%, rgba(57,52,180,0.09) 35%, transparent 68%)',
            filter: 'blur(45px)',
          }}
        />

        {/* Bottom glow */}
        <div
          className="absolute"
          style={{
            width: '45%',
            height: '30%',
            right: '15%',
            bottom: '-10%',
            background:
              'radial-gradient(ellipse, rgba(59,74,255,0.18), transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(130,150,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(130,150,255,0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage:
              'radial-gradient(ellipse 70% 70% at 75% 50%, black 0%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 70% at 75% 50%, black 0%, transparent 80%)',
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative z-[2] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-2 items-center">
          {/* ---------------------------------------------------------------- */}
          {/* Left side                                                         */}
          {/* ---------------------------------------------------------------- */}

          <div className="relative z-40">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.7rem] tracking-[0.2em] uppercase font-mono"
              style={{
                background: 'rgba(82,103,255,0.045)',
                border: '1px solid rgba(103,128,255,0.22)',
                color: '#8091C5',
              }}
            >
              <span
                className="w-[6px] h-[6px] rounded-full"
                style={{
                  background: '#6483FF',
                  boxShadow: '0 0 12px #6483FF',
                }}
              />

              Ideas · Design · Code · Grow
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="mt-7 font-display font-semibold leading-[0.94] text-[clamp(3.3rem,5.8vw,6rem)] tracking-[-0.055em]"
              style={{
                color: '#F7F9FF',
              }}
            >
              We build{' '}
              <span
                style={{
                  background:
                    'linear-gradient(90deg, #FFFFFF 0%, #7390FF 75%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                websites
              </span>
              <br />

              that build your
              <br />

              <span
                className="inline-block transition-all duration-[400ms]"
                style={{
                  background:
                    'linear-gradient(90deg, #4C8EFF 0%, #6A65FF 90%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                  opacity: visible ? 1 : 0,
                  filter: visible ? 'blur(0)' : 'blur(8px)',
                }}
              >
                {word}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.45,
                ease: [0.16, 0.84, 0.24, 1],
              }}
              className="mt-7 text-[1rem] md:text-[1.08rem] leading-[1.7] max-w-[49ch]"
              style={{
                color: 'rgba(188,198,220,0.72)',
              }}
            >
              Strategic design. Clean code. Seamless experiences.
              Everything you need to stand out and scale online.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.65,
              }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium overflow-hidden"
                style={{
                  color: '#fff',
                  background:
                    'linear-gradient(100deg, #3B6FFF 0%, #655AFF 100%)',
                  boxShadow:
                    '0 15px 45px -15px rgba(65,91,255,0.7)',
                }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start a Project
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>

                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(100deg, #4A7DFF 0%, #756DFF 100%)',
                  }}
                />
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium"
                style={{
                  color: '#F4F6FF',
                  border: '1px solid rgba(143,157,190,0.32)',
                  background: 'rgba(10,14,27,0.25)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span className="flex items-center gap-3">
                  View Our Work

                  <span
                    className="w-[6px] h-[6px] rounded-full transition-transform duration-300 group-hover:scale-150"
                    style={{
                      background: '#7188FF',
                    }}
                  />
                </span>
              </a>
            </motion.div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Right side                                                        */}
          {/* ---------------------------------------------------------------- */}

          <div
            className="relative h-[520px] md:h-[600px] lg:h-[650px]"
            aria-hidden="true"
          >
            <LaptopVisual />
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Trusted brands                                                      */}
        {/* ------------------------------------------------------------------ */}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.16, 0.84, 0.24, 1],
          }}
          className="relative z-40 mt-10 lg:-mt-3"
        >
          <div className="flex items-center gap-4">
            <span
              className="w-7 h-[1px]"
              style={{
                background: '#6279FF',
              }}
            />

            <p
              className="text-[0.62rem] tracking-[0.28em] uppercase font-mono"
              style={{
                color: 'rgba(168,178,205,0.6)',
              }}
            >
              Trusted by ambitious brands
            </p>

            <div
              className="h-[1px] flex-1 max-w-[100px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(100,120,255,0.25), transparent)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-8 md:gap-x-12 gap-y-5 mt-6">
            {TRUSTED_BY.map((brand, index) => (
              <motion.span
                key={brand.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 0.52, y: 0 }}
                whileHover={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="font-display text-[0.9rem] md:text-[1rem] transition-opacity duration-300"
                style={{
                  color: '#AAB4CC',
                }}
              >
                {brand.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom fade — intentionally uses the theme token, not SCENE_BG, so it
          blends into whatever the Services section actually resolves to
          (light or dark) rather than the hero's own fixed dark canvas. */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, var(--bg-primary), transparent)',
        }}
      />
    </section>
  );
}
'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Layers3, MapPin, Users, ArrowUpRight } from 'lucide-react';
import { useTheme } from '@/lib/theme-provider';

const LightRays = dynamic(() => import('./LightRays'), {
  ssr: false,
});

const RAYS_COLOR_DARK = '#BFE3FF';
const RAYS_COLOR_LIGHT = '#2555E0';

const ease = [0.16, 0.84, 0.24, 1] as const;

export default function About() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{
        background: `
          radial-gradient(
            55% 100% at 100% 45%,
            var(--ambient-2) 0%,
            transparent 70%
          ),
          radial-gradient(
            45% 80% at 0% 100%,
            var(--ambient-3) 0%,
            transparent 72%
          ),
          var(--bg-secondary)
        `,
        borderBlock: '1px solid var(--border-soft)',
      }}
    >
      {/* =========================================================
          ATMOSPHERE
      ========================================================= */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: theme === 'light' ? 0.08 : 0.14,
        }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor={
            theme === 'light'
              ? RAYS_COLOR_LIGHT
              : RAYS_COLOR_DARK
          }
          raysSpeed={0.35}
          lightSpread={0.85}
          rayLength={2}
          pulsating={false}
          fadeDistance={1}
          saturation={1.1}
          followMouse
          mouseInfluence={0.04}
          noiseAmount={0}
          distortion={0}
        />
      </div>

      {/* Very subtle technical grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.025,
          backgroundImage: `
            linear-gradient(
              var(--text-primary) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              var(--text-primary) 1px,
              transparent 1px
            )
          `,
          backgroundSize: '80px 80px',
          maskImage:
            'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
        }}
      />

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}

      <div
        className="
          relative z-10 mx-auto
          max-w-[1280px]
          px-5
          py-[clamp(4.5rem,7vw,7rem)]
          md:px-8
        "
      >
        {/* =======================================================
            SECTION HEADER
        ======================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease,
          }}
          className="flex items-center gap-3"
        >
          <span
            className="h-px w-9"
            style={{
              background: 'var(--accent-primary)',
            }}
          />

          <span className="eyebrow !m-0">
            <span className="eyebrow-num">06</span>
            The Studio
          </span>
        </motion.div>

        {/* =======================================================
            MAIN GRID
        ======================================================= */}

        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-14
            lg:grid-cols-[1.08fr_0.92fr]
            lg:items-center
            lg:gap-20
          "
        >
          {/* =====================================================
              LEFT — MANIFESTO
          ===================================================== */}

          <div className="relative">
            {/* Large heading */}
            <motion.h2
              initial={
                reduce
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 28 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.85,
                ease,
              }}
              className="
                max-w-[760px]
                text-[clamp(2.8rem,5vw,5rem)]
                font-medium
                leading-[0.94]
                tracking-[-0.06em]
              "
            >
              We build digital
              <br />
              <span
                style={{
                  color: 'var(--accent-primary)',
                }}
              >
                experiences
              </span>{' '}
              with intent.
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={
                reduce
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease,
              }}
              className="
                mt-8
                max-w-[610px]
                text-[0.98rem]
                leading-[1.8]
                text-text-muted
                md:text-[1.02rem]
              "
            >
              ArteStruo brings strategy, design, and engineering together
              to create digital experiences that are clear, considered,
              and built to perform.
            </motion.p>

            {/* =================================================
                PHILOSOPHY
            ================================================= */}

            <motion.div
              initial={
                reduce
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -10 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease,
              }}
              className="mt-8 flex items-start gap-4"
            >
              <div
                className="mt-1 h-10 w-[2px] flex-shrink-0"
                style={{
                  background:
                    'linear-gradient(to bottom, var(--accent-primary), transparent)',
                }}
              />

              <div>
                <p
                  className="font-accent text-[1.05rem] italic"
                  style={{
                    color: 'var(--text-primary)',
                  }}
                >
                  “Your vision. Our code.”
                </p>

                <p className="mt-1.5 text-[0.72rem] text-text-muted">
                  The philosophy behind every project we take on.
                </p>
              </div>
            </motion.div>

            {/* =================================================
                DETAILS
            ================================================= */}

            <motion.div
              initial={
                reduce
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: 0.28,
                ease,
              }}
              className="
                mt-9
                grid
                grid-cols-1
                border-t
                pt-5
                sm:grid-cols-3
                sm:gap-5
              "
              style={{
                borderColor: 'var(--border-soft)',
              }}
            >
              <StudioDetail
                icon={MapPin}
                label="Based in"
                value="Sri Lanka"
              />

              <StudioDetail
                icon={Users}
                label="Structure"
                value="Founder-led"
              />

              <StudioDetail
                icon={Layers3}
                label="Capabilities"
                value="11 disciplines"
              />
            </motion.div>
          </div>

          {/* =====================================================
              RIGHT — BRAND ARTIFACT
          ===================================================== */}

          <motion.div
            initial={
              reduce
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 28 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.9,
              delay: 0.08,
              ease,
            }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            {/* Ambient glow */}
            <div
              className="pointer-events-none absolute -inset-10"
              style={{
                background:
                  'radial-gradient(circle at center, color-mix(in srgb, var(--accent-primary) 12%, transparent), transparent 65%)',
                filter: 'blur(40px)',
              }}
            />

            {/* Orbital decoration behind card */}
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full"
              style={{
                border:
                  '1px solid color-mix(in srgb, var(--accent-primary) 18%, transparent)',
              }}
            />

            <div
              className="pointer-events-none absolute -bottom-8 -left-8 h-20 w-20 rounded-full"
              style={{
                border:
                  '1px solid color-mix(in srgb, var(--accent-primary) 12%, transparent)',
              }}
            />

            {/* =================================================
                CARD
            ================================================= */}

            <motion.div
              animate={
                reduce
                  ? {}
                  : {
                      y: [0, -5, 0],
                    }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
                relative
                overflow-hidden
                rounded-[1.5rem]
              "
              style={{
                background: `
                  radial-gradient(
                    75% 80% at 50% 0%,
                    color-mix(
                      in srgb,
                      var(--accent-primary) 10%,
                      transparent
                    ),
                    transparent 72%
                  ),
                  var(--bg-elevated)
                `,
                border:
                  '1px solid color-mix(in srgb, var(--text-primary) 10%, var(--border-soft))',
                boxShadow:
                  theme === 'light'
                    ? '0 30px 80px rgba(15,23,42,0.08)'
                    : '0 30px 90px rgba(0,0,0,0.28)',
              }}
            >
              {/* Top accent */}
              <div
                className="absolute left-0 right-0 top-0 h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-primary), var(--accent-cyan), transparent)',
                }}
              />

              {/* Card header */}
              <div
                className="flex items-center justify-between border-b px-6 py-4"
                style={{
                  borderColor: 'var(--border-soft)',
                }}
              >
                <div>
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.25em] text-text-muted">
                    ArteStruo
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background: 'var(--accent-primary)',
                      boxShadow:
                        '0 0 10px color-mix(in srgb, var(--accent-primary) 65%, transparent)',
                    }}
                  />

                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.18em] text-text-muted">
                    Digital Studio
                  </span>
                </div>
              </div>

              {/* =================================================
                  CARD VISUAL
              ================================================= */}

              <div
                className="
                  relative
                  flex
                  min-h-[340px]
                  items-center
                  justify-center
                  overflow-hidden
                "
              >
                {/* Center glow */}
                <div
                  className="absolute h-44 w-44 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, color-mix(in srgb, var(--accent-primary) 12%, transparent), transparent 68%)',
                    filter: 'blur(8px)',
                  }}
                />

                {/* Outer orbital ring */}
                <motion.div
                  animate={
                    reduce
                      ? {}
                      : {
                          rotate: 360,
                        }
                  }
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute h-[220px] w-[220px] rounded-full"
                  style={{
                    border:
                      '1px solid color-mix(in srgb, var(--accent-primary) 13%, transparent)',
                  }}
                >
                  {/* Orbit point */}
                  <span
                    className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      background: 'var(--accent-primary)',
                      boxShadow:
                        '0 0 10px color-mix(in srgb, var(--accent-primary) 80%, transparent)',
                    }}
                  />
                </motion.div>

                {/* Inner ring */}
                <div
                  className="absolute h-[160px] w-[160px] rounded-full"
                  style={{
                    border:
                      '1px dashed color-mix(in srgb, var(--accent-primary) 18%, transparent)',
                  }}
                />

                {/* Brand mark */}
                <motion.div
                  animate={
                    reduce
                      ? {}
                      : {
                          scale: [1, 1.025, 1],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="
                    relative
                    z-10
                    flex
                    h-[112px]
                    w-[112px]
                    items-center
                    justify-center
                    rounded-full
                  "
                  style={{
                    background:
                      'radial-gradient(circle at 35% 25%, color-mix(in srgb, var(--accent-primary) 22%, transparent), var(--bg-secondary) 72%)',
                    border:
                      '1px solid color-mix(in srgb, var(--accent-primary) 25%, var(--border-strong))',
                    boxShadow:
                      '0 0 50px color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                  }}
                >
                  <div className="relative h-12 w-12">
                    <Image
                      src="/artestruo-logo.png"
                      alt="ArteStruo"
                      fill
                      className="object-contain"
                      sizes="48px"
                    />
                  </div>
                </motion.div>

                {/* Small floating labels */}
                <div
                  className="
                    absolute
                    left-7
                    top-8
                    hidden
                    items-center
                    gap-2
                    sm:flex
                  "
                >
                  <span
                    className="h-px w-5"
                    style={{
                      background: 'var(--accent-primary)',
                    }}
                  />

                  <span className="font-mono text-[0.43rem] uppercase tracking-[0.18em] text-text-muted">
                    Crafted with intent
                  </span>
                </div>

                <div
                  className="
                    absolute
                    bottom-8
                    right-7
                    hidden
                    items-center
                    gap-2
                    sm:flex
                  "
                >
                  <span className="font-mono text-[0.43rem] uppercase tracking-[0.18em] text-text-muted">
                    SL / 01
                  </span>

                  <span
                    className="h-px w-5"
                    style={{
                      background: 'var(--accent-primary)',
                    }}
                  />
                </div>

                {/* Statement */}
                <div className="absolute bottom-8 left-0 right-0 z-10 text-center">
                  <p
                    className="
                      text-[0.68rem]
                      uppercase
                      tracking-[0.28em]
                    "
                    style={{
                      color: 'var(--text-primary)',
                    }}
                  >
                    Design
                    <span
                      className="mx-2"
                      style={{
                        color: 'var(--accent-primary)',
                      }}
                    >
                      /
                    </span>
                    Code
                    <span
                      className="mx-2"
                      style={{
                        color: 'var(--accent-primary)',
                      }}
                    >
                      /
                    </span>
                    Strategy
                  </p>

                  <p className="mt-2 text-[0.6rem] text-text-muted">
                    One studio. End-to-end digital craft.
                  </p>
                </div>
              </div>

              {/* Card footer */}
              <div
                className="flex items-center justify-between border-t px-6 py-4"
                style={{
                  borderColor: 'var(--border-soft)',
                }}
              >
                <span className="font-mono text-[0.48rem] uppercase tracking-[0.18em] text-text-muted">
                  06 — The Studio
                </span>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[0.48rem] text-text-muted">
                    Built with intent
                  </span>

                  <ArrowUpRight
                    className="h-3 w-3"
                    style={{
                      color: 'var(--accent-primary)',
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ===============================================================
   SMALL DETAIL COMPONENT
=============================================================== */

function StudioDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Icon
        className="h-3.5 w-3.5 flex-shrink-0"
        style={{
          color: 'var(--accent-primary)',
        }}
      />

      <div className="min-w-0">
        <p className="text-[0.55rem] uppercase tracking-[0.12em] text-text-muted/70">
          {label}
        </p>

        <p className="mt-0.5 text-[0.72rem] text-text-muted">
          {value}
        </p>
      </div>
    </div>
  );
}
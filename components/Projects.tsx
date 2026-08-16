'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/lib/data';
import RevealHeading from './RevealHeading';

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByPanel = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const panel = track.querySelector<HTMLElement>('.proj-panel');
    const width = (panel?.getBoundingClientRect().width ?? 600) + 28;
    track.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="py-[clamp(6rem,10vw,9rem)] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
          className="max-w-[720px] mb-10"
        >
          <p className="eyebrow">
            <span className="eyebrow-num">05</span> Selected Work
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
            Proof, not promises.
          </RevealHeading>
          <p className="mt-4 text-text-muted max-w-[52ch]">
            A closer look at systems we&rsquo;ve designed, built, and shipped.
          </p>
        </motion.div>

        {/* [PROJECT PLACEHOLDER — swap in real client case studies before launch] */}
        <div
          ref={trackRef}
          className="flex gap-7 overflow-x-auto pb-6 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {projects.map((p) => (
            <article
              key={p.name}
              className="proj-panel card-surface snap-start flex-shrink-0 grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-[clamp(1.75rem,3vw,2.75rem)] min-h-[360px]"
              style={{ flexBasis: 'min(84vw, 760px)' }}
            >
              <div className="relative h-[220px]" aria-hidden="true">
                <div className="fragment absolute" style={{ width: 220, height: 140, top: 0, left: 0 }}>
                  <div className="frag-top">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  <div className="frag-body">
                    <div className="bar accent" style={{ width: '50%' }} />
                    <div className="bar" style={{ width: '80%' }} />
                    <div className="bar" style={{ width: '60%' }} />
                  </div>
                </div>
                <div
                  className="fragment absolute"
                  style={{ width: 90, height: 150, bottom: 0, right: '10%', borderRadius: 24 }}
                >
                  <div className="frag-top">
                    <span className="dot" />
                  </div>
                  <div className="frag-body">
                    <div className="chip" style={{ width: 26, height: 26 }} />
                    <div className="bar" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>
              <div>
                <p className="font-mono text-[0.78rem] tracking-[0.1em] uppercase" style={{ color: 'var(--accent-primary)' }}>
                  {p.meta}
                </p>
                <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,1.9rem)]">{p.name}</h3>
                <p className="mt-3 text-text-muted">{p.outcome}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[0.72rem] tracking-[0.05em] px-3 py-[0.35rem] rounded-full"
                      style={{ border: '1px solid var(--border-soft)', color: 'var(--text-muted)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex gap-4 items-center mt-8">
          <button
            onClick={() => scrollByPanel(-1)}
            aria-label="Previous project"
            className="w-[46px] h-[46px] rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-[2px]"
            style={{ border: '1px solid var(--border-strong)' }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollByPanel(1)}
            aria-label="Next project"
            className="w-[46px] h-[46px] rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-[2px]"
            style={{ border: '1px solid var(--border-strong)' }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

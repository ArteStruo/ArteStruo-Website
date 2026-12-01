'use client';

import { useEffect, useRef } from 'react';

/*
  Dealt moment: word-highlight.
  The statement rests at low ink and turns to full ink word by word as it
  crosses the middle of the screen; it runs back on the way up.
*/

const STATEMENT =
  'Most businesses do not need more software. They need the *right* *software:* built around how they already work, connected to the tools they use, and smart enough to take repetitive work off the team.';

export default function Statement() {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>('.w'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => w.classList.add('on'));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.62;
      for (const w of words) {
        const top = w.getBoundingClientRect().top;
        w.classList.toggle('on', top < line);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const words = STATEMENT.split(' ');

  return (
    <section className="section ground-surface" id="approach" data-moment="word-highlight" aria-labelledby="approach-title">
      <div className="wrap">
        <h2 id="approach-title" className="statement-text" ref={textRef}>
          {words.map((raw, i) => {
            const strong = raw.startsWith('*');
            const word = raw.replace(/\*/g, '');
            return (
              <span key={i}>
                <span className={`w${strong ? ' strong' : ''}`}>{word}</span>
                {i < words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </h2>

        <div className="statement-foot">
          <p className="lead">
            That is the job we take on. We study the way your business already runs, then design and
            build the system that makes it faster.
          </p>
          <ul className="pillars">
            <li>
              <b>One team</b>
              <span className="body-s">Design, code and AI under one roof.</span>
            </li>
            <li>
              <b>Fixed quotes</b>
              <span className="body-s">A clear scope and price before work starts.</span>
            </li>
            <li>
              <b>Built to scale</b>
              <span className="body-s">Ready for ten customers or ten thousand.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

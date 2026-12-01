'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * Card loops: the fragment inside a card plays its short loop twice when it
 * scrolls into view, then rests. Hovering the card restarts it.
 */
export function useLoop<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const restart = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('run');
    void el.offsetWidth; // reflow so the animations start again
    el.classList.add('run');
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          restart();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [restart]);

  return { ref, onMouseEnter: restart };
}

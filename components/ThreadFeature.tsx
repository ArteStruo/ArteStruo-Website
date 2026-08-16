'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import RevealHeading from './RevealHeading';

// WebGL2 + ogl only ever run client-side, and the section should keep its
// CSS gradient fallback if the import or context creation fails — so we
// lazy-load it and gate on a feature probe before ever mounting it.
const WebThreads = dynamic(() => import('./WebThreads'), { ssr: false });

function useHasWebGL2() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      setSupported(!!(window.WebGL2RenderingContext && canvas.getContext('webgl2')));
    } catch {
      setSupported(false);
    }
  }, []);
  return supported;
}

export default function ThreadFeature() {
  const hasWebGL2 = useHasWebGL2();

  return (
    <section
      id="craft"
      className="relative overflow-hidden"
      style={{ background: '#060912', height: 'clamp(440px, 55vw, 620px)' }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        }}
      >
        {hasWebGL2 && (
          <WebThreads
            color1="#3B7BFF"
            color2="#4CC8FA"
            color3="#FFFFFF"
            speed={0.2}
            threadCount={6}
            frequency={5}
            spread={0.18}
            taper={1}
            position={0.5}
            fanMode="center"
            glow={0.02}
            falloff={0.6}
            thickness={1.1}
            brightness={0.78}
            opacity={1}
            mirror
            shimmer={false}
            grain
            grainIntensity={0.05}
            mouseInteraction
            mouseStrength={0.35}
          />
        )}
      </div>

      {/* Scrim: without this, the bright moving threads pass directly behind
          the text and wash it out at certain phases of the animation. A soft
          dark vignette centered on the copy keeps it legible at all times. */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 50%, rgba(3,5,12,0.72) 0%, rgba(3,5,12,0.4) 45%, transparent 78%)',
        }}
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-8 pointer-events-none">
        <p className="eyebrow justify-center" style={{ color: 'rgba(255,255,255,0.75)' }}>
          <span className="eyebrow-num" style={{ color: '#7FE0FF' }}>
            04
          </span>{' '}
          The Craft
        </p>
        <RevealHeading
          as="h2"
          className="text-white mt-3 leading-[1.1]"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.55)' }}
        >
          Every project starts as a single thread.
        </RevealHeading>
        <p
          className="mt-4 max-w-[46ch]"
          style={{ color: 'rgba(255,255,255,0.75)', textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}
        >
          Strategy, design, and code — pulled together until they read as one continuous line. It&rsquo;s the
          thread that runs through everything we ship.
        </p>
      </div>
    </section>
  );
}
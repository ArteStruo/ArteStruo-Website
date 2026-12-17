"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { PRIMARY_ACTION } from "@/lib/data";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** If WebGL is unavailable or the scene throws, keep the still poster. */
class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [canRender, setCanRender] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setPaused(mq.matches);
    setCanRender(webglAvailable());
    const onChange = () => {
      setReduced(mq.matches);
      if (mq.matches) setPaused(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-enter>
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__head">
            <div className="hero__title" style={{ ["--i" as string]: 0 }}>
              <p className="hero__notice">
                <span className="dot" aria-hidden />
                New for 2026: AI integration and business automation
              </p>
              <h1 id="hero-title" className="h1">
                Apps, software and AI for growing businesses
              </h1>
            </div>
            <div className="hero__side" style={{ ["--i" as string]: 1 }}>
              <p className="lead">
              We design and build websites, mobile apps and custom software, and add AI and
              automation to the way your business already works. One team, from first sketch to
              launch and beyond.
            </p>
              <div className="hero__actions">
                <a href={PRIMARY_ACTION.href} className="btn btn--primary">
                  {PRIMARY_ACTION.label}
                  <ArrowRight size={18} aria-hidden />
                </a>
                <a href="#work" className="btn btn--ghost">
                  See our work
                </a>
              </div>
            </div>
          </div>

          <div className="stage" ref={stageRef}>
            {!ready && (
              <div className="stage__poster" aria-hidden>
                <img src="/brand/varietic-mark.svg" alt="" width={360} height={360} />
              </div>
            )}

            {canRender && (
              <SceneBoundary onError={() => setReady(false)}>
                <HeroScene
                  animate={!paused && inView}
                  reduced={reduced}
                  onReady={() => setReady(true)}
                  onFail={() => {
                    setReady(false);
                    setCanRender(false);
                  }}
                />
              </SceneBoundary>
            )}

            {canRender && ready && (
              <button
                type="button"
                className="stage__pause"
                onClick={() => setPaused((p) => !p)}
                aria-label={
                  paused ? "Play the 3D animation" : "Pause the 3D animation"
                }
              >
                {paused ? (
                  <Play size={16} aria-hidden />
                ) : (
                  <Pause size={16} aria-hidden />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

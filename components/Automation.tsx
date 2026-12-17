'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Brain,
  FileText,
  Globe,
  Pause,
  Play,
  Receipt,
  Target,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

type Pt = { x: number; y: number };
type FlowNode = { id: string; Icon?: LucideIcon; img?: string; title: string; sub: string };

/* Inputs from anywhere in the business -> the AI + automation layer -> results */
const NODES: FlowNode[] = [
  { id: 's1', Icon: Globe, title: 'Website and email', sub: 'Enquiries, orders' },
  { id: 's2', Icon: Users, title: 'CRM and sales', sub: 'Leads, customers' },
  { id: 's3', Icon: FileText, title: 'Files and records', sub: 'Invoices, forms' },
  { id: 'hub', img: '/brand/varietic-mark.svg', title: 'Your AI and automation layer', sub: 'Built to your requirements' },
  { id: 'o1', Icon: Target, title: 'Leads qualified', sub: 'Routed to sales' },
  { id: 'o2', Icon: Receipt, title: 'Invoices processed', sub: 'Posted to accounts' },
  { id: 'o3', Icon: BarChart3, title: 'Reports delivered', sub: 'Every Monday, 8:00' },
];

const SOURCES = ['s1', 's2', 's3'];
const OUTPUTS = ['o1', 'o2', 'o3'];

// Wide: sources across the top, the layer in the middle, results across the bottom (x, y are centres)
const WIDE: Record<string, Pt> = {
  s1: { x: 0.18, y: 0.2 }, s2: { x: 0.5, y: 0.2 }, s3: { x: 0.82, y: 0.2 },
  hub: { x: 0.5, y: 0.52 },
  o1: { x: 0.18, y: 0.84 }, o2: { x: 0.5, y: 0.84 }, o3: { x: 0.82, y: 0.84 },
};
// Narrow: one column, every node's left edge on one line (x is the left edge)
const NARROW: Record<string, Pt> = {
  s1: { x: 0.2, y: 0.07 }, s2: { x: 0.2, y: 0.19 }, s3: { x: 0.2, y: 0.31 },
  hub: { x: 0.2, y: 0.5 },
  o1: { x: 0.2, y: 0.69 }, o2: { x: 0.2, y: 0.81 }, o3: { x: 0.2, y: 0.93 },
};

const TOOLS = [
  { name: 'Gmail', icon: '/icons/gmail.svg' },
  { name: 'Salesforce', icon: '/icons/salesforce.svg' },
  { name: 'QuickBooks', icon: '/icons/quickbooks.svg' },
  { name: 'Google Sheets', icon: '/icons/google-sheets.svg' },
  { name: 'Slack', icon: '/icons/slack.svg' },
  { name: 'Notion', icon: '/icons/notion.svg', ink: true },
  { name: 'Shopify', icon: '/icons/shopify.svg' },
  { name: 'WhatsApp', icon: '/icons/whatsapp.svg' },
  { name: 'OpenAI', icon: '/icons/openai.svg', ink: true },
];

function Flow() {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) setPaused(true);
    // Run only while on screen
    const io = new IntersectionObserver(([e]) => {
      const s = svg.current;
      if (!s) return;
      if (e.isIntersecting && !reduce && !el.dataset.userPaused) s.unpauseAnimations();
      else s.pauseAnimations();
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const s = svg.current;
    if (!s || !box.current) return;
    if (paused) {
      s.pauseAnimations();
      box.current.dataset.userPaused = '1';
    } else {
      s.unpauseAnimations();
      delete box.current.dataset.userPaused;
    }
  }, [paused, size.w]);

  const narrow = size.w > 0 && size.w < 480;
  const L = narrow ? NARROW : WIDE;
  const P = (id: string) => ({ x: L[id].x * size.w, y: L[id].y * size.h });

  const paths: string[] = [];
  if (size.w) {
    const h = P('hub');
    if (narrow) {
      const railX = size.w * 0.1;
      SOURCES.forEach((id) => {
        const s = P(id);
        paths.push(`M ${s.x + 4} ${s.y} L ${railX} ${s.y} L ${railX} ${h.y} L ${h.x + 4} ${h.y}`);
      });
      OUTPUTS.forEach((id) => {
        const o = P(id);
        paths.push(`M ${h.x + 4} ${h.y} L ${railX} ${h.y} L ${railX} ${o.y} L ${o.x + 4} ${o.y}`);
      });
    } else {
      SOURCES.forEach((id) => {
        const s = P(id);
        const my = (s.y + h.y) / 2;
        paths.push(`M ${s.x} ${s.y} C ${s.x} ${my}, ${h.x} ${my}, ${h.x} ${h.y}`);
      });
      OUTPUTS.forEach((id) => {
        const o = P(id);
        const my = (o.y + h.y) / 2;
        paths.push(`M ${h.x} ${h.y} C ${h.x} ${my}, ${o.x} ${my}, ${o.x} ${o.y}`);
      });
    }
  }

  return (
    <div className={`flow${narrow ? ' flow--narrow' : ''}`} ref={box}>
      <svg ref={svg} className="wires" width={size.w} height={size.h} aria-hidden>
        {paths.map((d, i) => (
          <g key={`${i}-${size.w}`}>
            <path className="wire" d={d} />
            <circle className="pulse" r="3.5">
              <animateMotion
                dur="2.6s"
                begin={i < 3 ? `${i * 0.35}s` : `${1.3 + (i - 3) * 0.35}s`}
                repeatCount="indefinite"
                path={d}
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              />
            </circle>
          </g>
        ))}
      </svg>

      {size.w > 0 &&
        NODES.map((n) => {
          const p = P(n.id);
          const Icon = n.Icon;
          return (
            <div
              key={n.id}
              className={`node${n.id === 'hub' ? ' node--hub' : ''}`}
              style={{ left: p.x, top: p.y }}
            >
              {Icon ? (
                <Icon size={18} aria-hidden className="node__ic" />
              ) : (
                <img src={n.img} alt="" width={26} height={26} />
              )}
              <div>
                {n.title}
                <small>{n.sub}</small>
              </div>
            </div>
          );
        })}

      <button
        type="button"
        className="flow__pause"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play the workflow animation' : 'Pause the workflow animation'}
      >
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  );
}

export default function Automation() {
  return (
    <section className="section ground-inverse" id="ai" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="auto">
          <div className="auto__text">
            <h2 id="ai-title" className="h2">
              AI and automation, built for how you work
            </h2>
            <p className="lead">
              Two services that work best together. We build AI around your requirements, then
              automate the processes around it, so your team spends its time on growth.
            </p>

            <div className="duo">
              <div className="duo__item">
                <h3 className="h3">
                  <Brain size={20} aria-hidden /> AI integration
                </h3>
                <p className="body-s">
                  Custom AI trained on your own data: assistants for customers and staff, document
                  reading, forecasts and recommendations.
                </p>
              </div>
              <div className="duo__item">
                <h3 className="h3">
                  <Workflow size={20} aria-hidden /> Automation
                </h3>
                <p className="body-s">
                  Workflows that connect your systems and run repetitive work end to end: lead
                  follow-ups, invoicing, approvals and reports.
                </p>
              </div>
            </div>
          </div>

          <div className="auto__visual">
            <Flow />
            <div className="flow__tools">
              <span className="label">Works with</span>
              {TOOLS.map((t) => (
                <img
                  key={t.name}
                  src={t.icon}
                  alt={t.name}
                  title={t.name}
                  width={22}
                  height={22}
                  className={`tool-ic${t.ink ? ' ic-ink' : ''}`}
                />
              ))}
              <span className="body-s">and any tool with an API</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

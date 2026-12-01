import {
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  Cloud,
  Database,
  Globe,
  MousePointer2,
  Plug,
  Smartphone,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { processSteps } from '@/lib/data';

const AREAS = [
  { label: 'Web', Icon: Globe },
  { label: 'Mobile', Icon: Smartphone },
  { label: 'Cloud', Icon: Cloud },
  { label: 'Data', Icon: Database },
  { label: 'Integrations', Icon: Plug },
  { label: 'AI models', Icon: Brain },
];

function DiscoverViz() {
  const rows = [
    { t: 'Monthly sales', up: true },
    { t: 'Hours on admin', up: false },
    { t: 'Repeat customers', up: true },
  ];
  return (
    <div className="pviz pviz--list">
      {rows.map((r) => (
        <div key={r.t}>
          <span>{r.t}</span>
          {r.up ? <ArrowUpRight size={14} className="up" /> : <ArrowDownRight size={14} className="down" />}
        </div>
      ))}
    </div>
  );
}

function DesignViz() {
  return (
    <div className="pviz pviz--wire">
      <i className="w1" />
      <div className="row"><i className="w2" /><i className="w3" /></div>
      <i className="w4" />
      <MousePointer2 size={16} className="cursor" fill="currentColor" />
    </div>
  );
}

function BuildViz() {
  const commits = ['feat: customer portal', 'fix: payment retry', 'release: v1.4'];
  return (
    <div className="pviz pviz--log">
      {commits.map((c) => (
        <div key={c}><i />{c}</div>
      ))}
    </div>
  );
}

function LaunchViz() {
  return (
    <div className="pviz pviz--chart">
      <span className="ui-pill ui-pill--ok">Live</span>
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" width="100%" height="56">
        <path d="M0 52 C 30 50, 45 44, 70 40 S 110 30, 130 24 S 170 12, 200 6" fill="none" stroke="#1f43b8" strokeWidth="2" />
        <path d="M0 52 C 30 50, 45 44, 70 40 S 110 30, 130 24 S 170 12, 200 6 L 200 60 L 0 60 Z" fill="#1f43b8" opacity="0.08" />
      </svg>
    </div>
  );
}

const VIZ: ReactNode[] = [<DiscoverViz key="d" />, <DesignViz key="de" />, <BuildViz key="b" />, <LaunchViz key="l" />];

export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="process-title" className="h2">
            Four stages from first call to launch
          </h2>
          <p className="lead">
            One team throughout, and a working version in your hands early, so every decision is
            made on something real.
          </p>
        </div>

        <ol className="steps">
          {processSteps.map((s, i) => (
            <li key={s.num} className="card card--lift step">
              <span className="step__num">{s.num}</span>
              <div className="step__viz" aria-hidden>
                {VIZ[i]}
              </div>
              <h3 className="h3">{s.title}</h3>
              <p className="body-s">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="stack">
          <p className="stack__text">
            <b>No fixed tech stack.</b> We choose the languages, frameworks and platforms that fit
            your requirements, your team and your budget, and we work with the systems you already
            run.
          </p>
          <ul className="stack__list" aria-label="Areas we build in">
            {AREAS.map(({ label, Icon }) => (
              <li key={label}>
                <Icon size={16} aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

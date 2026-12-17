'use client';

import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { useLoop } from './useLoop';

function QueueFragment() {
  const rows = [
    { ch: '/icons/whatsapp.svg', t: 'Where is my refund for order 5512?', s: 'New' },
    { ch: '/icons/slack.svg', t: 'Login link expired for the team account', s: 'Open' },
    { ch: '/icons/google-sheets.svg', t: 'Export last month’s invoices', s: 'Done' },
  ];
  return (
    <div className="ui ui-window" aria-hidden>
      <div className="ui-bar">
        <i /><i /><i />
        <span className="url">supporty / shared inbox</span>
      </div>
      <div className="queue">
        {rows.map((r) => (
          <div className="queue__row" key={r.t}>
            <img className="queue__ch" src={r.ch} alt="" width={18} height={18} />
            <span className="t">{r.t}</span>
            <span className={`ui-pill${r.s === 'Done' ? ' ui-pill--ok' : ''}`}>{r.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const [first, second, third] = projects;
  const loop = useLoop<HTMLElement>();

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="work-title" className="h2">
            Products we shipped in 2026
          </h2>
          <p className="lead">
            A restaurant platform, an artist site and a SaaS support tool. Different industries, the
            same standard of build.
          </p>
        </div>

        <div className="work">
          {[first, second, third].map((p) => (
            <a key={p.name} className="card proj" href={p.url} target="_blank" rel="noopener noreferrer">
              <div className="proj__media">
                <img src={p.image} alt={`${p.name} website, home page`} width={1836} height={880} loading="lazy" />
              </div>
              <div className="proj__body">
                <span className="label">{p.meta}</span>
                <h3 className="h3">
                  {p.name} <ArrowUpRight size={18} aria-hidden />
                </h3>
                <p className="body-s">{p.outcome}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

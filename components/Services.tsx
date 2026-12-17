'use client';

import { Check, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLoop } from './useLoop';

function ServiceCard({
  label,
  title,
  body,
  wide,
  children,
}: {
  label: string;
  title: string;
  body: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const loop = useLoop<HTMLElement>();
  return (
    <article
      ref={loop.ref}
      onMouseEnter={loop.onMouseEnter}
      className={`card card--lift svc${wide ? ' svc--wide' : ''}`}
    >
      <div className="svc__text">
        <span className="label">{label}</span>
        <h3 className="h3">{title}</h3>
        <p className="body-s">{body}</p>
      </div>
      <div className="svc__panel" aria-hidden>
        {children}
      </div>
    </article>
  );
}

/* Website: a company site taking an enquiry */
function SiteFragment() {
  return (
    <>
      <div className="ui ui-window">
        <div className="ui-bar">
          <i /><i /><i />
          <span className="url">yourcompany.com</span>
        </div>
        <div className="site">
          <div className="site__hero">
            <b>Services built around your goals</b>
            <span className="site__line" />
            <span className="site__line site__line--short" />
          </div>
          <div className="site__form">
            <span className="site__input">Name</span>
            <span className="site__input">Work email</span>
            <span className="site__btn">Request a quote</span>
          </div>
        </div>
      </div>
      <div className="toast">
        <Check size={14} /> New enquiry received
      </div>
    </>
  );
}

/* Mobile app: a customer's order or service request, tracked */
function PhoneFragment() {
  return (
    <div className="phone">
      <div className="phone__screen">
        <div className="phone__notch" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <b style={{ fontWeight: 500, fontSize: 13 }}>Request #5821</b>
          <span className="ui-pill">Today</span>
        </div>
        <div className="phone__bar"><span /></div>
        <div className="track">
          <div className="track__step done"><span className="track__dot" />Submitted</div>
          <div className="track__step done"><span className="track__dot" />Approved</div>
          <div className="track__step done live"><span className="track__dot" />In progress</div>
          <div className="track__step"><span className="track__dot" />Completed</div>
        </div>
        <div className="ui-pill ui-pill--ok" style={{ justifySelf: 'start' }}>Notifications on</div>
      </div>
    </div>
  );
}

/* Custom software: an operations dashboard */
function DashFragment() {
  return (
    <div className="ui ui-window">
      <div className="ui-bar">
        <i /><i /><i />
        <span className="url">admin / overview</span>
      </div>
      <div className="dash">
        <div className="dash__kpis">
          <div className="dash__kpi"><span className="label" style={{ fontSize: 10 }}>Orders</span><b>1,284</b></div>
          <div className="dash__kpi"><span className="label" style={{ fontSize: 10 }}>Users</span><b>8,930</b></div>
          <div className="dash__kpi"><span className="label" style={{ fontSize: 10 }}>Sites</span><b>6</b></div>
        </div>
        <svg className="dash__chart" viewBox="0 0 300 64" preserveAspectRatio="none" width="100%">
          <defs>
            <linearGradient id="dashfill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#c8441d" stopOpacity="0.18" />
              <stop offset="1" stopColor="#c8441d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 52 L30 46 L60 49 L90 38 L120 41 L150 30 L180 33 L210 22 L240 25 L270 14 L300 9 L300 64 L0 64 Z" fill="url(#dashfill)" />
          <path className="line" d="M0 52 L30 46 L60 49 L90 38 L120 41 L150 30 L180 33 L210 22 L240 25 L270 14 L300 9" fill="none" stroke="#c8441d" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

/* AI integration: an assistant answering from the company's own data */
function AiFragment() {
  return (
    <div className="ui ui-window">
      <div className="ui-bar">
        <i /><i /><i />
        <span className="url">Company assistant</span>
      </div>
      <div className="chat">
        <div className="bubble bubble--in">Which invoices are overdue this month?</div>
        <div className="bubble bubble--out bubble--late">
          <div className="bubble__who" style={{ color: 'rgba(255,255,255,.75)' }}>
            <Sparkles size={11} /> Assistant
          </div>
          7 invoices, 3 of them over 30 days. Want me to draft the reminders?
        </div>
      </div>
    </div>
  );
}

/* Automation: one workflow run, step by step */
function AutomationFragment() {
  const steps = ['New lead from website form', 'Added to CRM and scored', 'Welcome email sent', 'Sales team notified'];
  return (
    <div className="ui ui-window">
      <div className="ui-bar">
        <i /><i /><i />
        <span className="url">Workflow / new lead</span>
      </div>
      <ol className="runlog">
        {steps.map((s, i) => (
          <li key={s} style={{ ['--d' as string]: `${i * 0.45}s` }}>
            <span className="runlog__dot"><Check size={10} /></span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-title" className="h2">
            Five services for any kind of business
          </h2>
          <p className="lead">
            Retail, finance, health, logistics, education or a start-up with one idea: start with one
            service, or bring us the whole roadmap.
          </p>
        </div>

        <div className="services">
          <ServiceCard
            label="Websites"
            title="Websites that win customers"
            body="Company sites, online stores and portals that load fast, rank well and bring in enquiries."
          >
            <SiteFragment />
          </ServiceCard>
          <ServiceCard
            label="Mobile apps"
            title="Apps people keep using"
            body="iOS and Android apps for your customers, staff or partners, from one codebase."
          >
            <PhoneFragment />
          </ServiceCard>
          <ServiceCard
            label="Custom software"
            title="Software that scales with you"
            body="Platforms, dashboards and internal systems with the accounts, roles and integrations you need."
          >
            <DashFragment />
          </ServiceCard>
          <ServiceCard
            wide
            label="AI integration"
            title="AI built to your requirements"
            body="Assistants, document reading and forecasts, designed around your goals and trained on your own data."
          >
            <AiFragment />
          </ServiceCard>
          <ServiceCard
            wide
            label="Automation"
            title="Processes that run themselves"
            body="Workflows that connect your tools and finish repetitive work end to end, from leads to invoices to reports."
          >
            <AutomationFragment />
          </ServiceCard>
        </div>
      </div>
    </section>
  );
}

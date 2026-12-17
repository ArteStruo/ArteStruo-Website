'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/data';

const NEEDS = ['Website or store', 'Mobile app', 'Custom software', 'AI and automation', 'Not sure yet'];

type Errors = Partial<Record<'name' | 'email' | 'details', string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const details = String(data.get('details') || '').trim();
    const needs = data.getAll('needs').map(String);

    const next: Errors = {};
    if (!name) next.name = 'Write your name so we know who to reply to.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Write an email address we can reply to, like you@company.com.';
    if (details.length < 10) next.details = 'Write a sentence or two about what you want to build.';
    setErrors(next);
    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    const subject = `New project: ${needs.length ? needs.join(', ') : 'enquiry'} — ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nLooking for: ${needs.join(', ') || 'Not specified'}\n\n${details}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section className="section" id="start" aria-labelledby="start-title">
      <div className="wrap">
        <div className="contact">
          <div className="contact__text">
            <h2 id="start-title" className="h2">
              Tell us what you want to build
            </h2>
            <p className="lead">
              A few lines about your business and the problem to solve is enough. We reply within one
              business day with next steps and a time for a free discovery call.
            </p>
            <ul className="contact__meta">
              <li><span>Discovery call</span><span>Free, 30 minutes</span></li>
              <li><span>Quote</span><span>Fixed price, in writing</span></li>
              <li><span>Reply</span><span>Within one business day</span></li>
            </ul>
          </div>

          <form className="card contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                {errors.name && <span id="e-name" className="err">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="f-email">Work email</label>
                <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
                {errors.email && <span id="e-email" className="err">{errors.email}</span>}
              </div>
            </div>

            <fieldset className="field">
              <legend>What do you need?</legend>
              <div className="chips" style={{ marginTop: 8 }}>
                {NEEDS.map((n) => (
                  <label className="chip" key={n}>
                    <input type="checkbox" name="needs" value={n} />
                    <span>{n}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field field--grow">
              <label htmlFor="f-details">Project details</label>
              <textarea id="f-details" name="details" aria-invalid={!!errors.details} aria-describedby={errors.details ? 'e-details' : undefined} />
              {errors.details && <span id="e-details" className="err">{errors.details}</span>}
            </div>

            {sent ? (
              <p className="sent" role="status">
                <Check size={18} aria-hidden style={{ flex: 'none', marginTop: 3 }} />
                Your project details are in a new email, ready to send from your mail app. We reply
                within one business day.
              </p>
            ) : (
              <button type="submit" className="btn btn--primary" style={{ justifySelf: 'start' }}>
                Send project details
                <ArrowRight size={18} aria-hidden />
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

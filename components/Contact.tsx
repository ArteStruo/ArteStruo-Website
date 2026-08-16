'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import RevealHeading from './RevealHeading';

function Field({
  id,
  label,
  type = 'text',
  textarea = false,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <div className="relative mb-6">
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          placeholder=" "
          required
          className="peer w-full bg-transparent border-0 border-b py-[0.85rem] px-[0.1rem] text-[1rem] outline-none resize-y min-h-[90px]"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder=" "
          required
          className="peer w-full bg-transparent border-0 border-b py-[0.85rem] px-[0.1rem] text-[1rem] outline-none"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
        />
      )}
      <label
        htmlFor={id}
        className="absolute left-[0.1rem] top-[0.85rem] text-[1rem] pointer-events-none origin-top-left transition-all duration-300 text-text-muted peer-focus:-translate-y-[1.4rem] peer-focus:scale-[0.82] peer-focus:text-[var(--accent-primary)] peer-[:not(:placeholder-shown)]:-translate-y-[1.4rem] peer-[:not(:placeholder-shown)]:scale-[0.82]"
      >
        {label}
      </label>
      <span
        className="absolute left-0 bottom-0 h-[1.5px] w-0 peer-focus:w-full transition-all duration-300"
        style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-cyan))' }}
      />
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire this up to a real endpoint (Resend, Formspree, an API route, etc).
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="py-[clamp(6rem,10vw,9rem)]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
        >
          <p className="eyebrow">
            <span className="eyebrow-num">07</span> Get In Touch
          </p>
          <RevealHeading as="h2" className="mt-4 text-[clamp(2.1rem,4vw,3.2rem)]">
            Let&rsquo;s Build Something Amazing
          </RevealHeading>
          <p className="mt-5 text-text-muted max-w-[38ch]">
            Tell us what you&rsquo;re building — we&rsquo;ll come back with a clear next step, not a sales pitch.
          </p>
          <div className="flex flex-col gap-2 mt-10">
            <a href="mailto:hello@artestruo.com" className="text-text-muted text-[0.95rem] hover:text-[var(--accent-primary)] transition-colors">
              artestruo@gmail.com
            </a>
            <a href="tel:+10000000000" className="text-text-muted text-[0.95rem] hover:text-[var(--accent-primary)] transition-colors">
              +94 (072) 815-3310
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 0.84, 0.24, 1] }}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field id="f-name" label="Name" />
            <Field id="f-email" label="Email" type="email" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field id="f-company" label="Company" />
            <div className="relative mb-6">
              <select
                id="f-type"
                required
                defaultValue=""
                className="peer w-full bg-transparent border-0 border-b py-[0.85rem] px-[0.1rem] text-[1rem] outline-none appearance-none cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              >
                <option value="" disabled hidden></option>
                <option>Website</option>
                <option>E-commerce</option>
                <option>SaaS</option>
                <option>Mobile App</option>
                <option>Booking System</option>
                <option>Dashboard</option>
                <option>POS</option>
                <option>Video</option>
                <option>Other</option>
              </select>
              <label
                htmlFor="f-type"
                className="absolute left-[0.1rem] top-[0.85rem] text-[1rem] pointer-events-none origin-top-left transition-all duration-300 text-text-muted peer-focus:-translate-y-[1.4rem] peer-focus:scale-[0.82] peer-focus:text-[var(--accent-primary)]"
              >
                Project Type
              </label>
            </div>
          </div>
          <Field id="f-message" label="Message" textarea />

          <p className="text-[0.85rem] -mt-2 mb-6 h-5" style={{ color: 'var(--accent-primary)' }} aria-live="polite">
            {submitted && "Thanks — your message is in. We'll be in touch within one business day."}
          </p>

          <button type="submit" className="btn btn-primary">
            <span>
              Send Message <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}

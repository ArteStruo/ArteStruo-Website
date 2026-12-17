# Varietic Solutions — Next.js + Tailwind

Next.js 14 (App Router) + TypeScript + Tailwind CSS port of the Varietic Solutions site.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's here

- **`app/`** — root layout (fonts, metadata, favicons, OG/Twitter tags) and the single page that assembles every section.
- **`components/`** — one component per section (`Hero`, `Services`, `Process`, `Proof`, `ThreadFeature`, `Projects`, `About`, `Contact`, `Footer`), plus shared UI (`Nav`, `DotNav`, `ScrollProgress`, `ThemeToggle`, `RevealHeading`, `Connector`, `CountUp`, `ParticleField`, `Loader`).
- **`components/WebThreads.tsx`** and **`components/LightRays.tsx`** — your original WebGL/`ogl` components, used as-is. `WebThreads` powers the "Craft" section; `LightRays` sits behind the About section, both loaded via `next/dynamic` with `ssr: false` since WebGL only exists in the browser.
- **`lib/data.ts`** — all copy-adjacent content (services, process steps, pillars, projects, nav links) as typed arrays, so editing copy doesn't mean touching JSX.
- **`lib/theme-provider.tsx`** — the dark/light theme context. Reads `prefers-color-scheme` and `localStorage` on mount, persists on toggle.

## Design tokens

All colors, spacing, shadows, and easing curves live as CSS custom properties in `app/globals.css`, ported 1:1 from the static build, and are exposed to Tailwind via `tailwind.config.ts` (e.g. `bg-bg-primary`, `text-text-muted`, `shadow-glow`). Change a token once in `globals.css` and it propagates everywhere, in both themes.

## Known gaps vs. the static build

Ported faithfully: hero (atmosphere, glass card, orbit badge, rotating word, impact panel), services grid + filters, process, proof, both WebGL features (threads + light rays, theme-aware color), projects, about, contact form (client-side only), footer, dot-nav, scroll progress, ambient particle field, text-reveal headings, loader.

Not yet ported (lower priority, happy to add on request):
- Custom cursor (dot + lagging ring) and magnetic button hover
- Grain/noise texture overlay on `body::before` exists in CSS but a few section-local micro-details from the static build were simplified

## Before deploying

1. **Contact form** — `components/Contact.tsx` currently only does a client-side "submitted" state; wire `handleSubmit` up to a real endpoint (a Next.js Route Handler, Resend, Formspree, etc).
2. **Real project case studies** — `lib/data.ts` → `projects` is placeholder content (marked with a comment). Swap in real ones before launch.
3. **Production domain** — `app/layout.tsx` has `SITE_URL = 'https://varietic.example'` as a placeholder for `metadataBase` (used to resolve the OG image to an absolute URL). Update it to your real domain, or social crawlers won't be able to fetch the preview image.
4. **`ogl`** is a real npm dependency now (not a CDN import), so `npm install` needs network access as usual — no special CDN/CSP considerations left over from the static build.

export interface Service {
  tag: string;
  group: string;
  title: string;
  desc: string;
  icon: string; // inner SVG path markup
}

export const services: Service[] = [
  {
    tag: '01',
    group: 'Web',
    title: 'Business Websites',
    desc: 'Considered, fast, and built to convert — a site that represents your business the way you actually run it.',
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M7 6.2h.01M10 6.2h.01"/>',
  },
  {
    tag: '02',
    group: 'Web',
    title: 'E-commerce Websites',
    desc: 'Storefronts engineered for browsing-to-checkout — catalogue, cart, and payments working as one system.',
    icon: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6"/>',
  },
  {
    tag: '03',
    group: 'Platforms',
    title: 'SaaS Platforms',
    desc: 'Multi-tenant products with the auth, billing, and workflow foundations that let you ship features, not plumbing.',
    icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  },
  {
    tag: '04',
    group: 'Platforms',
    title: 'Mobile Applications',
    desc: 'iOS and Android apps built on a shared foundation, tuned for the way people actually hold their phones.',
    icon: '<rect x="6" y="2" width="12" height="20" rx="2.4"/><path d="M11 18h2"/>',
  },
  {
    tag: '05',
    group: 'Systems',
    title: 'Admin Dashboards',
    desc: 'Internal tools that make your data legible — the control room behind the product your customers see.',
    icon: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  },
  {
    tag: '06',
    group: 'Business Systems',
    title: 'Restaurant Ordering Systems',
    desc: "Menu, kitchen, and delivery in sync — from a diner's tap to the ticket that hits the pass.",
    icon: '<path d="M6 2v7a2 2 0 0 0 4 0V2"/><path d="M8 9v13"/><path d="M17 2c-2 0-3 2-3 5s1 4 3 4 3-1 3-4-1-5-3-5z"/><path d="M17 11v11"/>',
  },
  {
    tag: '07',
    group: 'Business Systems',
    title: 'Booking & Management Systems',
    desc: 'Calendars, availability, and reminders that hold up under real-world double-bookings.',
    icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18"/><path d="M8 2v4M16 2v4"/><path d="M8 14h.01M12 14h.01M16 14h.01"/>',
  },
  {
    tag: '08',
    group: 'Business Systems',
    title: 'POS Systems',
    desc: 'Point-of-sale software built for the counter — quick, reliable, and honest about connectivity drops.',
    icon: '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/><path d="M9 13h6"/>',
  },
  {
    tag: '09',
    group: 'Business Systems',
    title: 'Payment Gateway Integration',
    desc: 'Checkout and billing wired in correctly the first time — reconciled, secure, and boring in the best way.',
    icon: '<rect x="2" y="5" width="20" height="14" rx="2.2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
  },
  {
    tag: '10',
    group: 'Support',
    title: 'Website Maintenance & Support',
    desc: 'Ongoing care after launch — updates, monitoring, and a team that answers when something breaks.',
    icon: '<path d="M14.7 6.3a4 4 0 0 1-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 1 5.4-5.4l-3.6 3.6-2-2z"/>',
  },
  {
    tag: '11',
    group: 'Creative',
    title: 'Video Editing / Video Production',
    desc: "Product films, social cuts, and brand video — shot or edited to match everything else you've built.",
    icon: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
  },
];

export const serviceGroups = ['All', ...Array.from(new Set(services.map((s) => s.group)))];

export interface ProjectItem {
  name: string;
  meta: string;
  outcome: string;
  tags: string[];
  image?: string;
  url?: string;
}

// [PLACEHOLDER — swap in real client case studies before launch]
export const projects: ProjectItem[] = [
  /*{
    name: 'Supporty',
    meta: 'SaaS · Support Platform · 2026',
    outcome:
      'A multi-channel ticketing platform that unified chat, email, and calls into one queue — cutting average response time significantly.',
    tags: ['SaaS', 'Dashboard', 'Multi-channel'],
  },*/
  {
    name: 'Ceylon Curry Pot',
    meta: 'Restaurant · Ordering & Loyalty Platform · 2026',
    outcome:
      'A full online ordering experience for an authentic Sri Lankan kitchen — live menu, real-time order tracking, and a rewards program that turns first-time orders into repeat customers.',
    tags: ['Restaurant Website', 'Online Ordering', 'Loyalty Program'],
    image: '/projects/ceylon-curry-pot.png',
    url: 'https://ceyloncurrypot.lk',
  },
  {
    name: 'DJ Lidan',
    meta: 'Music · Artist Website · 2026',
    outcome:
      "A cinematic home base for Sri Lanka's progressive house scene — mixes, live dates, and a gallery built to book shows, not just look good.",
    tags: ['Business Website', 'Artist Site', 'Booking'],
    image: '/projects/dj-lidan.png',
    url: 'https://lidanmusic.com',
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We start by understanding your business, your users, and what success actually looks like — before a single pixel moves.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Wireframes, then a real design system — built to hold up in a stakeholder review, not just look good in isolation.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Production-grade code from day one. Nothing here is a throwaway prototype — what we design is what ships.',
  },
  {
    num: '04',
    title: 'Launch',
    desc: 'We stay through launch and past it — monitoring, iterating, and supporting what we built for as long as you need us.',
  },
];

export interface Pillar {
  title: string;
  desc: string;
  icon: string;
}

export const pillars: Pillar[] = [
  {
    title: 'Trusted by Businesses',
    desc: 'From first-time founders to established teams, businesses trust us to build the systems they run on.',
    icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  },
  {
    title: 'Focused on Your Success',
    desc: 'We measure our work by what it does for your business, not by how it looks in a portfolio.',
    icon: '<path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>',
  },
  {
    title: 'Technology That Grows With You',
    desc: 'Every platform we ship is built to scale — so it holds up as your product and traffic grow.',
    icon: '<path d="M13 2L3 14h7l-1 8 11-14h-7z"/>',
  },
];

export const navLinks = [
  { href: '#home', label: 'Home', dot: 'home' },
  { href: '#services', label: 'Services', dot: 'services' },
  { href: '#process', label: 'Process', dot: 'process' },
  { href: '#projects', label: 'Projects', dot: 'projects' },
  { href: '#about', label: 'About', dot: 'about' },
  { href: '#contact', label: 'Contact', dot: 'contact' },
];

// Single source for the site's copy-heavy data.

// Contact address the project form opens in the visitor's mail app.
// Replace with the real inbox (or swap the form to an API route / form service).
export const CONTACT_EMAIL = 'hello@artestruo.example';

export const PRIMARY_ACTION = { label: 'Start a project', href: '#start' };

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#ai', label: 'AI & automation' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

export interface ProjectItem {
  name: string;
  meta: string;
  outcome: string;
  image?: string;
  url?: string;
}

export const projects: ProjectItem[] = [
  {
    name: 'Ceylon Curry Pot',
    meta: 'Restaurant ordering and loyalty platform',
    outcome:
      'Live menu, real-time order tracking and a rewards programme that brings first-time customers back.',
    image: '/projects/ceylon-curry-pot.png',
    url: 'https://ceyloncurrypot.lk',
  },
  {
    name: 'DJ Lidan',
    meta: 'Artist website and booking',
    outcome: 'Mixes, live dates and a gallery, built to book shows for a progressive house DJ.',
    image: '/projects/dj-Lidan.png',
    url: 'https://lidanmusic.com',
  },
  {
    name: 'The Legends Hut',
    meta: 'Restaurant ordering',
    outcome: 'Live menu, Room reservations and online ordering for a Sri Lankan Family restaurant',
    image: '/projects/the-legends-hut.png',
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
    desc: 'We learn how your business runs and agree what success looks like, in numbers you can track.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Clickable designs you can put in front of real customers before a line of code is written.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Production code from day one, shipped in weekly releases you can try for yourself.',
  },
  {
    num: '04',
    title: 'Launch and grow',
    desc: 'We launch, watch the numbers and keep improving, with support for as long as you need it.',
  },
];


export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope. After a free discovery call we send a fixed quote that lists exactly what is included, so the price does not move halfway through.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'Whatever suits the project. We pick the stack for your requirements, scale and budget, and we can build on the technology your team already knows.',
  },
  {
    q: 'How long does a build take?',
    a: 'A focused website takes weeks; a full platform or app takes months. Before we start you get a timeline with dated milestones.',
  },
  {
    q: 'Can you work with the systems we already use?',
    a: 'Yes. We connect to ERPs, CRMs, accounting software, payment gateways, Google Workspace, Microsoft 365 and most tools with an API, so nothing is replaced without a reason.',
  },
  {
    q: 'What can AI and automation do for a business like ours?',
    a: 'AI handles work that needs judgement, like answering questions or reading documents. Automation handles the repetitive steps around it. We start with the process that costs your team the most hours.',
  },
  {
    q: 'Do you look after the product after launch?',
    a: 'Yes. Maintenance, monitoring, security updates and new features, on a plan that fits how fast your business is moving.',
  },
];

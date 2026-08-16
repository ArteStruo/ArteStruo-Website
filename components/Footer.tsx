import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-soft)' }} className="pt-12 pb-8">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 flex flex-wrap items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-[0.65rem]" aria-label="ArteStruo home">
          <span className="w-[26px] h-[26px] relative">
            <Image src="/artestruo-logo.png" alt="ArteStruo monogram" fill className="object-contain" />
          </span>
          <span className="font-display font-semibold text-[1rem]">ArteStruo</span>
        </a>
        <ul className="flex gap-6 list-none">
          {[
            ['#services', 'Services'],
            ['#projects', 'Projects'],
            ['#about', 'About'],
            ['#contact', 'Contact'],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="text-text-muted text-[0.9rem] hover:text-[var(--accent-primary)] transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-text-muted text-[0.82rem]">© 2026 ArteStruo. Digital Craftsmen.</p>
      </div>
    </footer>
  );
}

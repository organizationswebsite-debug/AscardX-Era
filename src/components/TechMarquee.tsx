import React from 'react';

const MARQUEE_ITEMS = [
  'Web Development',
  'Custom Software',
  'AI & Automation',
  'Mobile Applications',
  'UI/UX Design',
  'Brand Identity',
  'WordPress Engineering',
  'E-commerce Solutions',
  'Digital Marketing',
  'Search Optimization',
  'IT Consulting',
  'Business Technology',
];

export const TechMarquee: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-track relative overflow-hidden border-y border-ink/10 bg-ink py-4"
      aria-label="Core capabilities ticker"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent"
      />

      <div className="marquee-inner flex w-max animate-marquee-smooth items-center gap-8 pr-8 will-change-transform">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-white/90">
              {label}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${idx % 2 === 0 ? 'bg-gold' : 'bg-brand'}`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Lightbulb, Sparkles } from 'lucide-react';
import { COMPANY } from '../data/company';

interface Pillar {
  id: 'innovation' | 'intelligence' | 'impact';
  index: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
  icon: React.FC<{ className?: string }>;
}

const PILLARS: Pillar[] = [
  {
    id: 'innovation',
    index: '01',
    label: 'Innovation',
    headline: 'Fresh Technical Thinking Built for Modern Reality',
    description:
      'We approach business problems with modern software architecture, creative digital design, and forward-looking engineering rather than outdated generic templates.',
    highlights: [
      'Modular, maintainable web & software architectures',
      'Distinctive digital brand & interface craftsmanship',
      'Scalable foundations ready to evolve with growth',
    ],
    icon: Lightbulb,
  },
  {
    id: 'intelligence',
    index: '02',
    label: 'Intelligence',
    headline: 'Structured Systems & Practical Automation',
    description:
      'We turn disconnected manual processes into thoughtful, organized workflows — bringing clarity to data, inquiries, operations, and everyday business decisions.',
    highlights: [
      'Workflow mapping & practical AI-assisted automation',
      'Centralized operational systems & portal integration',
      'Human-centered clarity with sensible oversight',
    ],
    icon: Cpu,
  },
  {
    id: 'impact',
    index: '03',
    label: 'Impact',
    headline: 'Technology Aligned With Meaningful Growth',
    description:
      'Every product, identity system, and digital strategy is designed with one goal: strengthening credibility, improving efficiency, and supporting long-term progress.',
    highlights: [
      'Clearer digital presence & stakeholder trust',
      'Streamlined internal operations across teams',
      'Sustainable pathways for digital transformation',
    ],
    icon: Sparkles,
  },
];

export const PhilosophySwitcher: React.FC = () => {
  const [activeId, setActiveId] = useState<Pillar['id']>('innovation');
  const current = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const Icon = current.icon;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Brand Philosophy
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {COMPANY.tagline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          “{COMPANY.philosophy}”
        </p>

        <div className="mt-7 flex flex-col gap-2.5" role="tablist" aria-label="Brand philosophy pillars">
          {PILLARS.map((pillar) => {
            const active = pillar.id === activeId;
            const TabIcon = pillar.icon;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(pillar.id)}
                className={`relative flex items-center gap-3.5 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  active
                    ? 'border-ink bg-ink text-white shadow-card'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-brand/50 hover:text-ink'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    active ? 'bg-gold text-ink' : 'bg-slate-100 text-brand'
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                </span>
                <div className="flex flex-1 items-center justify-between">
                  <span className="font-display text-sm font-bold">{pillar.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? 'text-gold' : 'text-slate-400'
                    }`}
                  >
                    {pillar.index}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-panel-soft sm:p-10">
          <div className="bg-brand-progress absolute left-0 right-0 top-0 h-[3px]" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                  <Icon className="h-3.5 w-3.5" />
                  Pillar {current.index} · {current.label}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {COMPANY.parentOrganization}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {current.description}
              </p>

              <div className="mt-7 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
                {current.highlights.map((item, i) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gold/25 font-mono text-[10px] font-bold text-ink">
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-xs font-medium leading-snug text-ink">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

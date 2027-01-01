import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarClock, Info, Sparkles } from 'lucide-react';
import { COMPANY, EDUCATIONAL_INITIATIVE } from '../data/company';
import { Reveal } from '../components/Reveal';

export const InitiativesPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-ink py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-35" />
        <div className="container-site relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
            <BookOpen className="h-3.5 w-3.5" />
            {EDUCATIONAL_INITIATIVE.label}
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            {EDUCATIONAL_INITIATIVE.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {EDUCATIONAL_INITIATIVE.summary}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-site">
          <div className="flex flex-col gap-4 rounded-2xl border border-gold/60 bg-gold-50 p-6 sm:flex-row sm:items-start">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-ink">
              <Info className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                Clear Distinction From Core Commercial Services
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {EDUCATIONAL_INITIATIVE.disclaimer}
              </p>
              <p className="mt-2 text-xs text-slate-700">
                Looking for paid business software, web development, AI automation, or consulting?{' '}
                <Link to="/services" className="font-semibold text-brand underline">
                  Explore AscardX Era’s 12 Commercial Services →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 pb-20">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Initiative Focus
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Encouraging Practical Digital Literacy
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {EDUCATIONAL_INITIATIVE.focusAreas.map((area, idx) => (
              <Reveal key={area.title} delay={idx * 0.05}>
                <div className="surface-card flex h-full flex-col p-7">
                  <span className="inline-flex w-fit rounded-md bg-gold/25 px-2 py-0.5 font-mono text-xs font-bold text-ink">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-ink">
                    <CalendarClock className="h-5 w-5 text-brand" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.15em]">
                      Workshop Schedule
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    Upcoming Free Sessions
                  </h3>
                  <p className="mt-2 font-mono text-xs text-slate-600">
                    {EDUCATIONAL_INITIATIVE.schedulePlaceholder}
                  </p>
                </div>
                <Link to="/contact?type=initiative" className="btn-dark shrink-0">
                  Inquire About Workshops
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <p className="mt-8 text-xs text-slate-500">
            Community workshops operate under {COMPANY.name} ({COMPANY.parentOrganization}) as an
            outreach effort to support future tech leaders — separate from our commercial client
            engagements.
          </p>
        </div>
      </section>
    </div>
  );
};

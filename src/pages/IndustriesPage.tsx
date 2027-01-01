import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AUDIENCE_SEGMENTS } from '../data/company';
import { SERVICES } from '../data/services';
import { IconResolver } from '../components/IconResolver';
import { Reveal } from '../components/Reveal';
import { TiltCard3D } from '../components/TiltCard3D';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Target Audience &amp; Sectors</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Digital Capabilities Shaped Around Your Sector’s Priorities
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            AscardX Era designs commercial technology solutions for organizations across growth
            stages — from ambitious startups to established enterprises pursuing digital
            transformation.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/60 py-16 lg:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {AUDIENCE_SEGMENTS.map((segment, idx) => (
            <Reveal key={segment.slug} delay={Math.min(idx * 0.03, 0.16)}>
              <TiltCard3D maxTilt={4}>
                <article className="surface-card flex h-full flex-col p-7 hover:border-brand/45">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-gold">
                      <IconResolver name={segment.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold text-ink">{segment.title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {segment.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Key Focus Areas
                    </p>
                    <ul className="mt-3 space-y-2">
                      {segment.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex-1 content-end">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Relevant Core Services
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {segment.recommendedServices.map((slug) => {
                        const s = SERVICES.find((item) => item.slug === slug);
                        if (!s) return null;
                        return (
                          <Link
                            key={slug}
                            to={`/services/${slug}`}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:bg-brand-50 hover:text-brand"
                          >
                            {s.shortName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>

        <div className="container-site mt-14">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold">
                Don’t see your exact organization type listed?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Our IT consulting and custom technology services adapt to diverse operational contexts.
              </p>
            </div>
            <Link to="/contact" className="btn-gold shrink-0">
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

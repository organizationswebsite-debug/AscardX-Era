import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Eye, Info, Target } from 'lucide-react';
import {
  BRAND_PERSONALITY_TRAITS,
  COMPANY,
  CORE_VALUES,
} from '../data/company';
import { IconResolver } from '../components/IconResolver';
import { Reveal } from '../components/Reveal';
import { TeamSection } from '../components/TeamSection';
import { TiltCard3D } from '../components/TiltCard3D';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Studio Hero */}
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">About AscardX Era</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            A Corporate Technology Company Driven by Purpose &amp; Intelligence
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {COMPANY.overview}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold">
            <Building2 className="h-4 w-4" />
            <span>
              Operating under <strong className="text-white">{COMPANY.parentOrganization}</strong> ·{' '}
              {COMPANY.industry}
            </span>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="bg-white py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Identity &amp; Positioning
            </p>
            <h2 className="section-heading mt-2">
              More Than a Service Vendor. A Technology Partner.
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7">
            <p>{COMPANY.positioning}</p>
            <p>
              We work with a focus on clarity, professionalism, and scalable architecture —
              helping organizations establish credible digital presences, streamline internal
              workflows, strengthen their brand systems, and pursue practical innovation.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <span className="inline-block rounded-md bg-gold px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                Brand Philosophy
              </span>
              <p className="mt-3 font-display text-lg font-bold text-ink">
                {COMPANY.tagline}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">{COMPANY.philosophy}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200/80 bg-slate-50/75 py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal direction="left">
            <TiltCard3D maxTilt={4}>
              <div className="surface-card flex h-full flex-col p-8 hover:border-brand/45">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-gold">
                  <Eye className="h-6 w-6" />
                </span>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Our Vision
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  Trusted Innovation &amp; Meaningful Transformation
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{COMPANY.vision}</p>
              </div>
            </TiltCard3D>
          </Reveal>

          <Reveal delay={0.06} direction="right">
            <TiltCard3D maxTilt={4}>
              <div className="surface-card flex h-full flex-col p-8 hover:border-brand/45">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                  <Target className="h-6 w-6" />
                </span>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Our Mission
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  Creative, Reliable &amp; Scalable Solutions
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{COMPANY.mission}</p>
              </div>
            </TiltCard3D>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Core Values
            </p>
            <h2 className="section-heading mt-2">
              The Principles Behind Everything We Build
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.name} delay={Math.min(idx * 0.03, 0.16)}>
                <TiltCard3D maxTilt={4}>
                  <div className="surface-card h-full p-6 hover:border-brand/40">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand">
                        <IconResolver name={val.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-md bg-gold/25 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">
                        {val.index}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-ink">{val.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Core Team */}
      <TeamSection variant="about" />

      {/* Brand Personality & Transparency Notice */}
      <section className="border-t border-slate-200/80 bg-slate-50/75 py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Brand Personality</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              How AscardX Era Communicates
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every website experience, client conversation, and visual asset aims to reflect a
              distinctive corporate technology identity defined by these qualities:
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {BRAND_PERSONALITY_TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-ink shadow-sm"
                >
                  {trait}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-6">
            <div className="surface-card flex h-full flex-col justify-between p-7">
              <div>
                <div className="flex items-center gap-2 text-brand">
                  <Info className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                    Accuracy &amp; Transparency Notice
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  Built on Verified Information Only
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  AscardX Era maintains strict honesty in corporate representation. This website
                  deliberately omits unverified metrics, client testimonials, awards, certifications,
                  and office addresses until verified corporate records are finalized and inserted.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Our separate free educational workshops are community learning initiatives and
                  remain distinct from our commercial technology services.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/services" className="btn-primary">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-dark">
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

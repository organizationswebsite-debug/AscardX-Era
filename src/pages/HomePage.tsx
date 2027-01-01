import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cpu,
  Lock,
} from 'lucide-react';
import {
  AUDIENCE_SEGMENTS,
  COMPANY,
  CORE_VALUES,
  EDUCATIONAL_INITIATIVE,
} from '../data/company';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/services';
import { HeroTechShowcase } from '../components/HeroTechShowcase';
import { IconResolver } from '../components/IconResolver';
import { InteractiveProcess3D } from '../components/InteractiveProcess3D';
import { PhilosophySwitcher } from '../components/PhilosophySwitcher';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { TechMarquee } from '../components/TechMarquee';
import { TiltCard3D } from '../components/TiltCard3D';

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroCopyY = useTransform(heroScroll, [0, 1], [0, 44]);
  const heroVisualY = useTransform(heroScroll, [0, 1], [0, -28]);

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Bright Luminous White Hero — Black Typography, AscardX Blue & Gold Yellow Accents, Realistic 3D Sculpture */}
      <section
        ref={heroRef}
        className="bg-hero-studio relative flex min-h-[calc(100vh-74px)] items-center overflow-hidden border-b border-slate-100"
      >
        <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-70" />

        <div className="container-site relative z-10 py-14 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Executive Copy */}
            <motion.div
              style={{ y: heroCopyY }}
              className="lg:col-span-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-gold ring-4 ring-gold/25" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                  {COMPANY.parentOrganization}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.7rem]"
              >
                Intelligent Digital Solutions Built for{' '}
                <span className="relative inline-block text-brand">
                  Modern Business.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-gold"
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                AscardX Era partners with startups, businesses, and organizations to transform
                ideas into structured software, distinctive digital brands, and scalable
                technology ecosystems.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink/70"
              >
                {COMPANY.tagline} &nbsp;·&nbsp;{' '}
                <span className="text-brand">{COMPANY.identity}</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link to="/services" className="btn-primary !px-6 !py-3.5">
                  Explore 12 Core Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-dark !px-6 !py-3.5">
                  Request a Consultation
                </Link>
                <a
                  href={COMPANY.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-brand"
                >
                  <Lock className="h-3.5 w-3.5 text-brand" />
                  CRM Portal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>

              {/* Clean Minimal Pillar Line (no fake stats!) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.38 }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                  12 Specialized Services
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  Local &amp; International Focus
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Unified CRM Ecosystem
                </span>
              </motion.div>
            </motion.div>

            {/* Right Realistic 3D Technology Architecture Showcase */}
            <motion.div
              style={{ y: heroVisualY }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative lg:col-span-6"
            >
              <HeroTechShowcase />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Sleek Black Capabilities Marquee with Yellow & Blue Nodes */}
      <TechMarquee />

      {/* 3. Interactive Brand Philosophy Switcher (White Studio) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-site">
          <Reveal>
            <PhilosophySwitcher />
          </Reveal>
        </div>
      </section>

      {/* 4. All 12 Core Services (Clean Light Canvas + Zero-Lag 3D Tilt Cards) */}
      <section className="border-y border-slate-200/80 bg-slate-50/75 py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Commercial Technology Offerings
              </p>
              <h2 className="section-heading mt-2">
                Twelve Core Services. One Cohesive Technology Partner.
              </h2>
              <p className="section-lead mt-3">
                Explore each dedicated service to understand its business purpose, capabilities,
                and potential applications for your organization.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-600"
            >
              Open full services catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          {/* Animated Filter Tabs */}
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services by practice area"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-gold text-ink' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => (
              <Reveal key={service.slug} delay={Math.min(idx * 0.03, 0.18)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. High-Contrast Black Methodology Band with Scroll-Drawing Blue→Yellow Rail */}
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-light">How We Approach Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              A Structured Methodology From Concept to Deployment
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Every engagement follows four disciplined phases designed to keep business goals,
              architecture, and stakeholders clearly aligned.
            </p>
          </Reveal>

          <InteractiveProcess3D />
        </div>
      </section>

      {/* 6. Industries & Target Audience (Clean White Surface) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Who We Serve
              </p>
              <h2 className="section-heading mt-2">
                Tailored Digital Solutions Across Diverse Sectors
              </h2>
              <p className="section-lead mt-3">
                From emerging startups to established organizations pursuing digital
                transformation, we align technology with distinct operational priorities.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-600"
            >
              Explore industry focus
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_SEGMENTS.map((segment, idx) => (
              <Reveal key={segment.slug} delay={Math.min(idx * 0.03, 0.16)}>
                <TiltCard3D maxTilt={4}>
                  <div className="surface-card flex h-full flex-col p-5 hover:border-brand/45 hover:shadow-card-hover">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-gold">
                      <IconResolver name={segment.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-ink">
                      {segment.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {segment.summary}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Core Values (Light Surface) */}
      <section className="border-y border-slate-200/80 bg-slate-50/75 py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Our Foundation
            </p>
            <h2 className="section-heading mt-2">
              Eight Core Values Guiding Every Decision
            </h2>
            <p className="section-lead mt-3">
              Professionalism, integrity, and continuous learning shape how we collaborate with
              clients and design technology built to last.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => (
              <Reveal key={value.name} delay={Math.min(idx * 0.03, 0.16)}>
                <TiltCard3D maxTilt={4}>
                  <div className="surface-card h-full p-5 hover:border-brand/40">
                    <div className="flex items-center justify-between">
                      <IconResolver name={value.icon} className="h-5 w-5 text-brand" />
                      <span className="rounded-md bg-gold/25 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink">
                        {value.index}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-ink">
                      {value.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CRM Spotlight (Blue/Black Panel with Gold CTA) */}
      <section className="bg-white py-20">
        <div className="container-site">
          <Reveal>
            <div className="bg-blue-accent-panel relative overflow-hidden rounded-3xl p-8 text-white shadow-panel-soft lg:p-12">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    <Cpu className="h-3.5 w-3.5" />
                    Unified Operating Infrastructure
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                    Every Department. One Operating System.
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    AscardX Era operates on a centralized internal CRM &amp; company management
                    system designed to organize queries, leads, projects, and team workflows with
                    role-based access. Authorized team members can sign in directly through the
                    CRM portal.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <a
                    href={COMPANY.crmPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    <Lock className="h-4 w-4" />
                    Open CRM Portal
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <span className="text-xs text-slate-200/90 lg:text-right">
                    Internal work-account login required
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Separate Educational Initiative Strip */}
      <section className="border-t border-slate-200/80 bg-slate-50/80 py-16">
        <div className="container-site">
          <Reveal className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 lg:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                  <BookOpen className="h-3.5 w-3.5" />
                  {EDUCATIONAL_INITIATIVE.label}
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                  {EDUCATIONAL_INITIATIVE.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {EDUCATIONAL_INITIATIVE.summary}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                  <strong className="font-semibold text-ink">Note:</strong>{' '}
                  {EDUCATIONAL_INITIATIVE.disclaimer}
                </p>
              </div>
              <Link to="/initiatives" className="btn-secondary shrink-0">
                Learn About Community Initiatives
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Final Executive CTA */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Start a Business Inquiry
            </p>
            <h2 className="section-heading mt-3">
              Ready to Build a Stronger{' '}
              <span className="text-brand">Digital Foundation?</span>
            </h2>
            <p className="section-lead mt-4">
              Share your business goals, software requirements, or partnership ideas with
              AscardX Era. Let’s explore practical technology solutions aligned with your vision.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/contact" className="btn-primary !px-6 !py-3.5">
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="btn-dark !px-6 !py-3.5">
                About AscardX Era
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

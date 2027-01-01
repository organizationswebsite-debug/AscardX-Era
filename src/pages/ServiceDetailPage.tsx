import React, { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  HelpCircle,
  Info,
  Lightbulb,
  Target,
  Users,
} from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { Reveal } from '../components/Reveal';
import { ServiceBlueprintHeader } from '../components/ServiceBlueprintHeader';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceFAQAccordion } from '../components/ServiceFAQAccordion';
import { ServiceWorkflowScroll } from '../components/ServiceWorkflowScroll';
import { TiltCard3D } from '../components/TiltCard3D';
import { NotFoundPage } from './NotFoundPage';

const CHAPTERS = [
  { id: 'overview', label: 'Overview' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'deliverables', label: 'Deliverables & Stack' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'faq', label: 'FAQ' },
];

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(heroScroll, [0, 1], [0, 36]);
  const visualY = useTransform(heroScroll, [0, 1], [0, -24]);

  if (!service) return <NotFoundPage />;

  const related = service.relatedSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-white">
      {/* 1. High-Tech Scroll-Parallax Service Hero with Animated Orbital Blueprint */}
      <section
        ref={heroRef}
        className="bg-dark-studio relative overflow-hidden py-16 text-white lg:py-24"
      >
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All 12 Commercial Services
          </Link>

          <div className="mt-7 grid items-center gap-12 lg:grid-cols-12">
            <motion.div style={{ y: copyY }} className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                <span>
                  SVC.{service.index} · {service.category}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                {service.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {service.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="btn-gold"
                >
                  Discuss {service.shortName}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#capabilities" className="btn-ghost-light">
                  Explore Capabilities
                </a>
              </div>

              {/* Ideal For Chips */}
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
                <span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  <Users className="h-3.5 w-3.5 text-brand-300" />
                  Ideal for:
                </span>
                {service.idealFor.map((audience) => (
                  <span
                    key={audience}
                    className="rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-100"
                  >
                    {audience}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Orbital Blueprint Schematic */}
            <motion.div style={{ y: visualY }} className="lg:col-span-5">
              <ServiceBlueprintHeader service={service} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Slim Frosted Chapter Jump Bar */}
      <nav
        aria-label="Service sections"
        className="sticky top-[74px] z-30 border-b border-ink/10 bg-transparent backdrop-blur-xl"
      >
        <div className="container-site flex gap-1 overflow-x-auto py-2.5 no-scrollbar">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink/75 transition-colors hover:bg-ink hover:text-gold"
            >
              {ch.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 3. Purpose, Approach & Evaluation Focus */}
      <section id="overview" className="scroll-mt-32 bg-white py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-7">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Purpose &amp; Strategic Context
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Why {service.name} Matters for Modern Organizations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{service.purpose}</p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Target className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">
                  Evaluation Focus
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {service.evaluationFocus}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.06} className="lg:col-span-5">
            <TiltCard3D maxTilt={4}>
              <div className="surface-card flex h-full flex-col justify-between p-7 hover:border-brand/45">
                <div>
                  <div className="flex items-center gap-2 text-brand">
                    <Compass className="h-5 w-5" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                      Our Engineering Approach
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {service.approachNote}
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold/50 bg-gold-50 p-4 text-xs leading-relaxed text-slate-800">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>
                    Capabilities, deliverables, and applications describe what this service is
                    designed to support — never claimed historical client results.
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </Reveal>
        </div>
      </section>

      {/* 4. Business Benefits (3D Tilt Cards) */}
      <section
        id="benefits"
        className="scroll-mt-32 border-y border-slate-200/80 bg-slate-50/75 py-16 lg:py-20"
      >
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Business Benefits
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Intended Value for Your Organization
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={idx * 0.05}>
                <TiltCard3D maxTilt={4}>
                  <div className="surface-card group relative flex h-full flex-col overflow-hidden p-6 hover:border-brand/50">
                    <span
                      aria-hidden="true"
                      className="bg-brand-progress absolute left-0 right-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <span className="inline-flex w-fit rounded-md bg-gold/25 px-2 py-0.5 font-mono text-xs font-bold text-ink">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-bold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Capabilities & Potential Applications */}
      <section id="capabilities" className="scroll-mt-32 bg-white py-16 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="surface-card h-full p-7 lg:p-8">
              <div className="flex items-center gap-2.5 text-brand">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                  Core Capabilities
                </p>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                What This Service Covers
              </h2>
              <ul className="mt-6 space-y-3">
                {service.capabilities.map((cap, idx) => (
                  <motion.li
                    key={cap}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    <span>{cap}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.06}>
            <div className="surface-card h-full p-7 lg:p-8">
              <div className="flex items-center gap-2.5 text-ink">
                <Lightbulb className="h-5 w-5 text-gold-600" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                  Potential Applications
                </p>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                Example Use Cases &amp; Scenarios
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Illustrative ways businesses and organizations can apply this service.
              </p>
              <ul className="mt-5 space-y-3">
                {service.applications.map((app, idx) => (
                  <motion.li
                    key={app}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.24) }}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-sm leading-relaxed text-slate-700 shadow-sm"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gold/25 font-mono text-[10px] font-bold text-ink">
                      0{idx + 1}
                    </span>
                    <span>{app}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Typical Deliverables & Tech Stack */}
      <section
        id="deliverables"
        className="scroll-mt-32 border-y border-slate-200/80 bg-slate-50/75 py-16 lg:py-20"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="surface-card h-full p-7 lg:p-8">
              <div className="flex items-center gap-2.5 text-ink">
                <FileCheck2 className="h-5 w-5 text-brand" />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Typical Deliverables
                </p>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                Concrete Outputs Planned Per Scope
              </h2>
              <ul className="mt-6 space-y-3">
                {service.typicalDeliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-6">
            <div className="surface-card flex h-full flex-col justify-between p-7 lg:p-8">
              <div>
                <div className="flex items-center gap-2.5 text-brand">
                  <Cpu className="h-5 w-5" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                    Technologies &amp; Methods
                  </p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  Core Tools &amp; Frameworks
                </h2>
                <p className="mt-2 text-xs text-slate-500">
                  Selected flexibly depending on project requirements, budget, and existing systems.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {service.techStack.map((tech, idx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-50"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx % 2 === 0 ? 'bg-brand' : 'bg-gold-500'
                        }`}
                      />
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Per-Service Scroll-Drawing Execution Workflow */}
      <section
        id="workflow"
        className="bg-dark-studio scroll-mt-32 relative overflow-hidden py-20 text-white lg:py-24"
      >
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-light">Execution Blueprint</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How {service.shortName} Moves From Plan to Launch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Scroll to trace the four tailored phases designed specifically for {service.name}.
            </p>
          </Reveal>

          <ServiceWorkflowScroll steps={service.processSteps} />
        </div>
      </section>

      {/* 8. Service-Specific Animated FAQs */}
      <section id="faq" className="scroll-mt-32 bg-white py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">
              <HelpCircle className="h-3.5 w-3.5" />
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              {service.shortName} FAQs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear, straightforward answers to help stakeholders evaluate fit, scope, and
              next steps.
            </p>
            <Link
              to={`/contact?service=${encodeURIComponent(service.slug)}`}
              className="btn-dark mt-6"
            >
              Ask a Specific Question
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <ServiceFAQAccordion faqs={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* 9. Related Services */}
      {related.length > 0 && (
        <section className="border-t border-slate-200/80 bg-slate-50/75 py-16 lg:py-20">
          <div className="container-site">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Connected Offerings</p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-ink">
                  Complementary Services
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-600"
              >
                Explore all 12 services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. CTA */}
      <section className="bg-white py-16">
        <div className="container-site">
          <div className="bg-blue-accent-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-8 text-white shadow-panel-soft lg:flex-row lg:items-center lg:p-11">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Project Inquiry
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Interested in {service.name}?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Share your goals and scope expectations with our team. We’ll reply with structured
                questions and practical next steps.
              </p>
            </div>
            <Link
              to={`/contact?service=${encodeURIComponent(service.slug)}`}
              className="btn-gold shrink-0"
            >
              Inquire About {service.shortName}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

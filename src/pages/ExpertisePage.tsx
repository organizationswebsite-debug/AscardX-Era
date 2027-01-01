import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, Compass, Layers, Palette, ShieldCheck } from 'lucide-react';
import { SERVICES, type ServiceCategory } from '../data/services';
import { Reveal } from '../components/Reveal';
import { TiltCard3D } from '../components/TiltCard3D';

interface DomainMeta {
  id: ServiceCategory;
  code: string;
  tagline: string;
  description: string;
  capabilities: string[];
  tools: string[];
  icon: React.FC<{ className?: string }>;
}

const DOMAINS: DomainMeta[] = [
  {
    id: 'Engineering & AI',
    code: 'EXP.01',
    tagline: 'Modular platforms, custom applications & practical workflow automation',
    description:
      'Focused on building responsive web platforms, tailored business software, mobile applications, flexible CMS setups, and intelligent process automations grounded in maintainability.',
    capabilities: [
      'Front-end & full-stack web application architecture',
      'Custom software modeling with role-based access boundaries',
      'AI-assisted automation pipelines with human oversight',
      'Cross-platform mobile apps & e-commerce storefronts',
    ],
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'Python', 'Flutter', 'WordPress', 'REST APIs'],
    icon: BrainCircuit,
  },
  {
    id: 'Design & Brand',
    code: 'EXP.02',
    tagline: 'Structured UI/UX systems & distinctive corporate identity craft',
    description:
      'Focused on turning complex business ideas into clear, intuitive interfaces and cohesive visual identities that perform seamlessly across web, mobile, and corporate collateral.',
    capabilities: [
      'Information architecture & interactive prototyping',
      'Design systems, typography scales & contrast accessibility',
      'Logo marks, identity guidelines & stationery suites',
      'Consistent visual direction for campaigns & pitch decks',
    ],
    tools: ['Figma', 'Design Tokens', 'Auto Layout', 'Prototyping', 'Adobe Illustrator', 'Photoshop', 'WCAG Basics'],
    icon: Palette,
  },
  {
    id: 'Growth & Marketing',
    code: 'EXP.03',
    tagline: 'Ethical organic discovery & strategic digital communication',
    description:
      'Focused on helping organizations reach the right audiences through disciplined technical SEO foundations, structured content planning, and brand-aligned digital campaigns.',
    capabilities: [
      'Technical SEO audits & semantic page architecture',
      'Keyword-to-page search intent mapping',
      'Digital channel strategy & content calendars',
      'Landing page alignment & iterative campaign review',
    ],
    tools: ['Search Console', 'GA4 Fundamentals', 'Schema.org', 'Core Web Vitals', 'Meta Ads', 'Google Ads'],
    icon: Layers,
  },
  {
    id: 'Strategy & Enterprise',
    code: 'EXP.04',
    tagline: 'Vendor-neutral IT advisory & connected operational ecosystems',
    description:
      'Focused on guiding leaders through technology choices, build-vs-buy assessments, CRM integration, and phased digital modernization without disrupting core operations.',
    capabilities: [
      'Current-state workflow & digital readiness assessments',
      'Build-vs-buy comparisons & architecture reviews',
      'Connecting public websites, CRMs & internal trackers',
      'Phased rollout planning & team onboarding guides',
    ],
    tools: ['Architecture Reviews', 'CRM Alignment', 'Cloud Strategy', 'Process Mapping', 'Role Governance', 'Roadmaps'],
    icon: Compass,
  },
];

const PRINCIPLES = [
  {
    title: 'Modular Architecture',
    desc: 'Systems organized into clean, reusable modules so future features remain easy to extend.',
  },
  {
    title: 'Clarity Over Complexity',
    desc: 'Plain executive communication, intuitive UI hierarchy, and right-sized technical stacks.',
  },
  {
    title: 'Performance Readiness',
    desc: 'Fast-loading layouts, optimized animations, and smooth responsiveness across devices.',
  },
  {
    title: 'Role & Data Hygiene',
    desc: 'Structured permissions, input validation, and clear operational ownership boundaries.',
  },
];

export const ExpertisePage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ServiceCategory>('Engineering & AI');
  const current = DOMAINS.find((d) => d.id === selectedId) ?? DOMAINS[0];
  const domainServices = SERVICES.filter((s) => s.category === current.id);
  const DomainIcon = current.icon;

  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Company · Expertise</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Four Integrated Domains of Digital Expertise
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Explore the engineering, design, growth, and strategic capability areas AscardX Era
            brings together to support modern organizations.
          </p>
        </div>
      </section>

      {/* Interactive Domain Matrix */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Expertise domains">
            {DOMAINS.map((domain) => {
              const active = domain.id === selectedId;
              const Icon = domain.icon;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(domain.id)}
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? 'border-ink bg-ink text-white shadow-card'
                      : 'border-slate-200 bg-white text-ink hover:border-brand/50'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        active ? 'bg-gold text-ink' : 'bg-brand-50 text-brand'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`font-mono text-[10px] font-semibold ${
                        active ? 'text-gold' : 'text-slate-400'
                      }`}
                    >
                      {domain.code}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-base font-bold">{domain.id}</p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-3 py-1 font-mono text-[11px] font-bold text-ink">
                    <DomainIcon className="h-3.5 w-3.5" />
                    {current.code} · {current.id}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {current.tagline}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {current.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                      Technologies &amp; Methods
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {current.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Related Services in This Domain
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {domainServices.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-50 hover:text-brand"
                        >
                          <span>{s.name}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Architectural Standards */}
      <section className="border-t border-slate-200/80 bg-slate-50/75 py-16 lg:py-20">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <ShieldCheck className="h-3.5 w-3.5" />
              Guiding Standards
            </p>
            <h2 className="section-heading mt-2">
              How We Approach Quality Across Disciplines
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <TiltCard3D maxTilt={4}>
                  <div className="surface-card h-full p-6">
                    <span className="inline-flex rounded-md bg-gold/25 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

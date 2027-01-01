import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/services';
import { IconResolver } from '../components/IconResolver';
import { InteractiveProcess3D } from '../components/InteractiveProcess3D';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { ServicesTelemetryBanner } from '../components/ServicesTelemetryBanner';

export const ServicesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') as ServiceCategory | null;
  const validInitial =
    initialParam && SERVICE_CATEGORIES.includes(initialParam) ? initialParam : 'All';

  const [selected, setSelected] = useState<'All' | ServiceCategory>(validInitial);
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'blueprint'>('grid');

  useEffect(() => {
    const param = searchParams.get('category') as ServiceCategory | null;
    if (param && SERVICE_CATEGORIES.includes(param)) {
      setSelected(param);
    } else if (!param) {
      setSelected('All');
    }
  }, [searchParams]);

  const handleSelect = (category: 'All' | ServiceCategory) => {
    setSelected(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const visibleServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const catMatch = selected === 'All' || s.category === selected;
      const queryMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.techStack.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [selected, query]);

  return (
    <div className="bg-white">
      {/* Header + High-Tech Animated Capability Pipeline */}
      <section className="bg-dark-studio relative overflow-hidden py-16 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Core Commercial Services</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Digital Capabilities Engineered Around Business Goals
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            AscardX Era offers twelve specialized technology, design, growth, and consulting
            services. Explore each blueprint for capabilities, deliverables, technologies, and workflows.
          </p>

          <ServicesTelemetryBanner active={selected} onSelect={handleSelect} />
        </div>
      </section>

      {/* Catalog Controls + Animated View */}
      <section className="bg-slate-50/60 py-16 lg:py-20">
        <div className="container-site">
          {/* Search + View Switcher Bar */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => {
                const active = selected === category;
                const count =
                  category === 'All'
                    ? SERVICES.length
                    : SERVICES.filter((s) => s.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleSelect(category)}
                    className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border-transparent text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="services-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-0 bg-ink"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        active ? 'bg-gold text-ink' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-64 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services or tech..."
                  className="input-field !rounded-full !py-2 !pl-9 !text-xs"
                />
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  title="Grid view"
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === 'grid' ? 'bg-ink text-gold' : 'text-slate-500 hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  aria-label="Blueprint list view"
                  title="Blueprint list view"
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === 'blueprint' ? 'bg-ink text-gold' : 'text-slate-500 hover:text-ink'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-500">
            <span>
              SHOWING {visibleServices.length} / {SERVICES.length} MODULES
            </span>
            <span className="hidden sm:inline">
              {viewMode === 'grid' ? 'MODE: 3D CARD GRID' : 'MODE: TECHNICAL BLUEPRINT LIST'}
            </span>
          </div>

          {/* Animated Grid / Blueprint List */}
          {visibleServices.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-ink">
                No matching services found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing the search or choosing another practice area.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleSelect('All');
                }}
                className="btn-dark mt-5"
              >
                Show All 12 Services
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div
              layout
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleServices.map((service) => (
                  <motion.div
                    key={service.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ServiceCard service={service} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8 space-y-3">
              <AnimatePresence mode="popLayout">
                {visibleServices.map((service, idx) => (
                  <motion.div
                    key={service.slug}
                    layout
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx * 0.03, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className="group surface-card relative flex flex-col gap-4 overflow-hidden p-5 hover:border-brand/50 hover:shadow-card-hover lg:flex-row lg:items-center lg:justify-between lg:p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-progress absolute bottom-0 left-0 top-0 w-[3px] origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
                      />

                      <div className="flex items-start gap-4 lg:max-w-xl">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-ink group-hover:text-gold">
                          <IconResolver name={service.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-brand">
                              SVC.{service.index}
                            </span>
                            <span className="rounded bg-gold/25 px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                              {service.category}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-lg font-bold text-ink group-hover:text-brand">
                            {service.name}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {service.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 lg:max-w-md lg:justify-end">
                        {service.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[10px] font-medium text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                        <span className="ml-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-ink transition-colors group-hover:bg-brand group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Scroll-Drawing Engagement Framework */}
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-light">Engagement Framework</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How Services Move From Inquiry to Implementation
            </h2>
          </Reveal>
          <InteractiveProcess3D />

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-8 text-white">
            <div>
              <h3 className="font-display text-xl font-bold">
                Not sure which combination of services fits your goals?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Tell us about your operational challenge and we’ll recommend a structured starting scope.
              </p>
            </div>
            <Link to="/contact" className="btn-gold shrink-0">
              Start an Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

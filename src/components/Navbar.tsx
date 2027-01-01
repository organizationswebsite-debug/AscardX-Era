import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronDown,
  Cpu,
  HelpCircle,
  Mail,
  Menu,
  MessageSquareQuote,
  X,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES, type ServiceCategory } from '../data/services';
import { BrandMark } from './BrandMark';
import { IconResolver } from './IconResolver';

const NAV_GROUPS: ServiceCategory[] = [
  'Engineering & AI',
  'Design & Brand',
  'Growth & Marketing',
  'Strategy & Enterprise',
];

const COMPANY_LINKS = [
  {
    to: '/about',
    label: 'About Us',
    desc: 'Vision, mission, values & Moaz Group',
    icon: Building2,
  },
  {
    to: '/expertise',
    label: 'Expertise',
    desc: 'Technical domains & modern stack',
    icon: Cpu,
  },
  {
    to: '/testimonials',
    label: 'Testimonials',
    desc: 'Verified client feedback hub',
    icon: MessageSquareQuote,
  },
  {
    to: '/faqs',
    label: "FAQ's",
    desc: 'Common company & project answers',
    icon: HelpCircle,
  },
  {
    to: '/careers',
    label: 'Careers',
    desc: 'Culture & future opportunities',
    icon: Briefcase,
  },
  {
    to: '/contact',
    label: 'Contact Us',
    desc: 'Inquiries & strategic partnerships',
    icon: Mail,
  },
];

const COMPANY_PATHS = COMPANY_LINKS.map((l) => l.to);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isCompanyActive = COMPANY_PATHS.some((p) => location.pathname === p);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setCompanyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (companyRef.current && !companyRef.current.contains(e.target as Node)) {
        setCompanyOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setCompanyOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-brand font-semibold' : 'text-ink/80 hover:text-ink'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-transparent backdrop-blur-xl transition-colors duration-200 ${
        scrolled ? 'border-ink/10' : 'border-ink/[0.06]'
      }`}
    >
      <div className="container-site flex h-[74px] items-center justify-between gap-4">
        <Link
          to="/"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <BrandMark showParent size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          {/* Company Mega Dropdown */}
          <div
            ref={companyRef}
            className="relative"
            onMouseEnter={() => {
              setCompanyOpen(true);
              setServicesOpen(false);
            }}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setCompanyOpen((v) => !v);
                setServicesOpen(false);
              }}
              aria-expanded={companyOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                isCompanyActive ? 'font-semibold text-brand' : 'text-ink/80 hover:text-ink'
              }`}
            >
              Company
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${companyOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-panel-soft backdrop-blur-xl">
                    <div className="bg-brand-progress h-[2px] w-full" aria-hidden="true" />
                    <div className="grid grid-cols-2 gap-2 p-4">
                      {COMPANY_LINKS.map((item) => {
                        const ItemIcon = item.icon;
                        const active = location.pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setCompanyOpen(false)}
                            className={`group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                              active
                                ? 'bg-brand-50 text-brand'
                                : 'text-ink hover:bg-slate-100/80'
                            }`}
                          >
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                active
                                  ? 'bg-brand text-white'
                                  : 'bg-slate-100 text-ink group-hover:bg-ink group-hover:text-gold'
                              }`}
                            >
                              <ItemIcon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold leading-snug">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/90 px-5 py-3 text-[11px] text-slate-600">
                      <span>Operating under {COMPANY.parentOrganization}</span>
                      <span className="font-mono font-semibold text-brand">AscardX Era</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Mega Dropdown */}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => {
              setServicesOpen(true);
              setCompanyOpen(false);
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setServicesOpen((v) => !v);
                setCompanyOpen(false);
              }}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                location.pathname.startsWith('/services')
                  ? 'font-semibold text-brand'
                  : 'text-ink/80 hover:text-ink'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-panel-soft backdrop-blur-xl">
                    <div className="bg-brand-progress h-[2px] w-full" aria-hidden="true" />
                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 p-6">
                      {NAV_GROUPS.map((group) => {
                        const items = SERVICES.filter((s) => s.category === group);
                        return (
                          <div key={group}>
                            <p className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                              {group}
                            </p>
                            <ul className="space-y-1">
                              {items.map((service) => (
                                <li key={service.slug}>
                                  <Link
                                    to={`/services/${service.slug}`}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-ink"
                                  >
                                    <IconResolver
                                      name={service.icon}
                                      className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-brand"
                                    />
                                    <span className="font-medium">{service.shortName}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/90 px-6 py-3.5">
                      <span className="text-xs text-slate-600">
                        12 specialized commercial IT &amp; digital solution offerings
                      </span>
                      <Link
                        to="/services"
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-600"
                      >
                        View all services
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/industries" className={linkClass}>
            Industries
          </NavLink>
          <NavLink to="/initiatives" className={linkClass}>
            Initiatives
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={COMPANY.crmPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-ink/15 bg-transparent px-3.5 py-2 text-xs font-semibold text-ink backdrop-blur-md transition-colors hover:border-ink"
            title="Internal AscardX Era Work Account CRM"
          >
            <span>CRM Portal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link to="/contact" className="btn-primary !px-4 !py-2 !text-xs">
            Start a Conversation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-transparent text-ink backdrop-blur-md lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[82vh] overflow-y-auto border-t border-ink/10 bg-white/90 backdrop-blur-xl lg:hidden"
          >
            <div className="px-5 py-5">
              <nav className="space-y-1" aria-label="Mobile">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `block rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-brand-50 font-semibold text-brand' : 'text-ink/85 hover:bg-slate-100/70'
                    }`
                  }
                >
                  Home
                </NavLink>

                {/* Mobile Company Group */}
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 my-2">
                  <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                    Company
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {COMPANY_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          `rounded-lg px-2.5 py-2 text-xs font-medium ${
                            isActive
                              ? 'bg-brand text-white'
                              : 'text-ink/80 hover:bg-white'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>

                {[
                  { to: '/services', label: 'Services (All 12)' },
                  { to: '/industries', label: 'Industries' },
                  { to: '/initiatives', label: 'Educational Initiatives' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-brand-50 font-semibold text-brand'
                          : 'text-ink/85 hover:bg-slate-100/70'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-200/70 pt-4">
                <a
                  href={COMPANY.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full !py-2.5"
                >
                  CRM Portal (Staff Login)
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className="btn-primary w-full !py-2.5">
                  Start a Conversation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

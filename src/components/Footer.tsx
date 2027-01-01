import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      <div className="bg-brand-progress absolute left-0 right-0 top-0 h-[3px]" aria-hidden="true" />
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark variant="light" showParent />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {COMPANY.overview}
            </p>
            <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              {COMPANY.tagline}
            </p>
            <p className="mt-2 text-xs text-slate-400">{COMPANY.identity}</p>

            <a
              href={COMPANY.crmPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:bg-white/10"
            >
              <Lock className="h-3.5 w-3.5 text-gold" />
              <span>Access AscardX Era CRM</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition-colors hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="transition-colors hover:text-gold">
                  Expertise
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="transition-colors hover:text-gold">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="transition-colors hover:text-gold">
                  FAQ&apos;s
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition-colors hover:text-gold">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-gold">
                  Contact Us
                </Link>
              </li>
              <li className="border-t border-white/10 pt-2">
                <Link to="/initiatives" className="text-xs text-slate-400 transition-colors hover:text-gold">
                  Free Educational Initiatives
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Core Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-brand-300"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Solutions &amp; Contact</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.slice(6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-brand-300"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <a
                  href={COMPANY.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  www.ascardxera.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span>{COMPANY.contactPlaceholders.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span>{COMPANY.contactPlaceholders.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span>{COMPANY.contactPlaceholders.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. A company under{' '}
            <span className="font-medium text-white">{COMPANY.parentOrganization}</span>.
          </p>
          <p>
            Free educational workshops are a separate community initiative; AscardX Era is a commercial IT company.
          </p>
        </div>
      </div>
    </footer>
  );
};

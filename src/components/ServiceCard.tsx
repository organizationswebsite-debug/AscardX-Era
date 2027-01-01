import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { IconResolver } from './IconResolver';
import { TiltCard3D } from './TiltCard3D';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, compact = false }) => {
  return (
    <TiltCard3D maxTilt={4}>
      <Link
        to={`/services/${service.slug}`}
        className="group surface-card relative flex h-full flex-col overflow-hidden p-6 hover:border-brand/55 hover:shadow-card-hover"
      >
        {/* Top Blue→Yellow High-Tech Scanline */}
        <span
          aria-hidden="true"
          className="bg-brand-progress absolute left-0 right-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        />

        {/* Diagonal Laser Sheen Sweep on Hover (Pure GPU Transform) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-12 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-brand/[0.08] to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
        />

        {/* Subtle Corner Reticle Brackets on Hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-gold opacity-0 transition-all duration-300 group-hover:right-2.5 group-hover:top-2.5 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-brand opacity-0 transition-all duration-300 group-hover:bottom-2.5 group-hover:left-2.5 group-hover:opacity-100"
        />

        <div className="relative flex items-start justify-between gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand/15 transition-all duration-300 group-hover:scale-105 group-hover:bg-ink group-hover:text-gold group-hover:ring-ink">
            <IconResolver name={service.icon} className="h-5 w-5" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-500 transition-colors group-hover:bg-gold group-hover:text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-brand transition-colors group-hover:bg-ink" />
            SVC.{service.index}
          </span>
        </div>

        <div className="relative mt-5 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            {service.category}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink transition-colors group-hover:text-brand">
            {service.name}
          </h3>
          <p
            className={`mt-2.5 text-sm leading-relaxed text-slate-600 ${
              compact ? 'line-clamp-2' : ''
            }`}
          >
            {service.summary}
          </p>

          {!compact && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.techStack.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200/90 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 transition-colors group-hover:border-brand/30 group-hover:bg-brand-50/70 group-hover:text-ink"
                >
                  {tag}
                </span>
              ))}
              {service.techStack.length > 3 && (
                <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  +{service.techStack.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
          <span className="inline-flex items-center gap-2">
            Explore Blueprint
            <span className="h-1.5 w-1.5 rounded-full bg-gold opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </TiltCard3D>
  );
};

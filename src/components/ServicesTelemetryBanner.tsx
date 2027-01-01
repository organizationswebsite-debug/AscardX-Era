import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Compass, Layers, Palette } from 'lucide-react';
import type { ServiceCategory } from '../data/services';

interface ServicesTelemetryBannerProps {
  active: 'All' | ServiceCategory;
  onSelect: (category: 'All' | ServiceCategory) => void;
}

const NODES: {
  category: ServiceCategory;
  code: string;
  count: number;
  icon: React.FC<{ className?: string }>;
}[] = [
  { category: 'Engineering & AI', code: 'MOD.01', count: 6, icon: BrainCircuit },
  { category: 'Design & Brand', code: 'MOD.02', count: 2, icon: Palette },
  { category: 'Growth & Marketing', code: 'MOD.03', count: 2, icon: Layers },
  { category: 'Strategy & Enterprise', code: 'MOD.04', count: 2, icon: Compass },
];

/**
 * High-tech animated signal pipeline showing AscardX Era's 4 connected service modules.
 * Live SVG pulses travel smoothly along the connecting rail; clicking any module filters the catalog.
 */
export const ServicesTelemetryBanner: React.FC<ServicesTelemetryBannerProps> = ({
  active,
  onSelect,
}) => {
  return (
    <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
          Live Capability Matrix · Click Any Module to Filter
        </div>
        {active !== 'All' && (
          <button
            type="button"
            onClick={() => onSelect('All')}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300 transition-colors hover:text-white"
          >
            Reset Filter ×
          </button>
        )}
      </div>

      {/* Horizontal SVG signal bus on desktop */}
      <div className="relative">
        <svg
          viewBox="0 0 900 24"
          className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-6 w-full lg:block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="60" y1="12" x2="840" y2="12" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <line
            x1="60"
            y1="12"
            x2="840"
            y2="12"
            stroke="#087bff"
            strokeWidth="2"
            strokeDasharray="8 14"
            opacity="0.7"
          />
          <circle r="4.5" fill="#facc15">
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M60 12 L840 12" />
          </circle>
          <circle r="4" fill="#087bff">
            <animateMotion dur="3.6s" begin="1.8s" repeatCount="indefinite" path="M840 12 L60 12" />
          </circle>
        </svg>

        <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {NODES.map((node, idx) => {
            const isSelected = active === node.category;
            const Icon = node.icon;
            return (
              <motion.button
                key={node.category}
                type="button"
                onClick={() => onSelect(isSelected ? 'All' : node.category)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-gold bg-gold text-ink shadow-[0_0_24px_rgba(250,204,21,0.3)]'
                    : 'border-white/15 bg-ink/85 text-white hover:border-brand hover:bg-ink'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isSelected
                      ? 'bg-ink text-gold'
                      : 'bg-brand/20 text-brand-300 group-hover:bg-brand group-hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold ${
                        isSelected ? 'text-ink/70' : 'text-gold'
                      }`}
                    >
                      {node.code}
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isSelected ? 'bg-ink/10 text-ink' : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {node.count}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-display text-sm font-bold">{node.category}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

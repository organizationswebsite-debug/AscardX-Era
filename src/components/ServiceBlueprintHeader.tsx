import React from 'react';
import { motion } from 'framer-motion';
import type { ServiceItem } from '../data/services';
import { IconResolver } from './IconResolver';

interface ServiceBlueprintHeaderProps {
  service: ServiceItem;
}

/**
 * High-tech animated orbital blueprint schematic unique to each service detail page.
 * Pure lightweight SVG + GPU transforms (zero lag, crisp Retina rendering).
 */
export const ServiceBlueprintHeader: React.FC<ServiceBlueprintHeaderProps> = ({ service }) => {
  const orbitingTags = service.techStack.slice(0, 4);
  const tagPositions = [
    'left-0 top-5',
    'right-0 top-8',
    'left-2 bottom-6',
    'right-2 bottom-4',
  ];

  return (
    <div
      className="relative mx-auto flex h-[300px] w-full max-w-[380px] items-center justify-center sm:h-[330px]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 340 340" className="h-full w-full">
        {/* Outer static subtle track */}
        <circle
          cx="170"
          cy="170"
          r="142"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        {/* Rotating blue dashed calibration ring */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '170px 170px' }}
        >
          <circle
            cx="170"
            cy="170"
            r="142"
            fill="none"
            stroke="#087bff"
            strokeWidth="2.5"
            strokeDasharray="36 120 18 180"
            strokeLinecap="round"
          />
          <circle cx="312" cy="170" r="4.5" fill="#facc15" />
        </motion.g>

        {/* Counter-rotating gold inner ring */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '170px 170px' }}
        >
          <circle
            cx="170"
            cy="170"
            r="108"
            fill="none"
            stroke="rgba(250,204,21,0.55)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
          <circle cx="170" cy="62" r="3.5" fill="#087bff" />
          <circle cx="170" cy="278" r="3.5" fill="#facc15" />
        </motion.g>

        {/* Inner crosshair + subtle ring */}
        <circle
          cx="170"
          cy="170"
          r="66"
          fill="rgba(8,123,255,0.10)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <line x1="88" y1="170" x2="108" y2="170" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <line x1="232" y1="170" x2="252" y2="170" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <line x1="170" y1="88" x2="170" y2="108" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <line x1="170" y1="232" x2="170" y2="252" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      </svg>

      {/* Center Core Badge */}
      <div className="absolute flex flex-col items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.045, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-20 w-20 items-center justify-center rounded-2xl border border-gold/60 bg-gold text-ink shadow-[0_0_40px_rgba(250,204,21,0.28)]"
        >
          <IconResolver name={service.icon} className="h-9 w-9" />
        </motion.div>
        <span className="mt-2.5 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
          SVC.{service.index}
        </span>
      </div>

      {/* Orbiting Service-Specific Stack Pills */}
      {orbitingTags.map((tag, i) => (
        <motion.div
          key={tag}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.18 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute rounded-lg border border-white/15 bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-medium text-white shadow-lg ${tagPositions[i]}`}
        >
          <span
            className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${
              i % 2 === 0 ? 'bg-gold' : 'bg-brand'
            }`}
          />
          {tag}
        </motion.div>
      ))}
    </div>
  );
};

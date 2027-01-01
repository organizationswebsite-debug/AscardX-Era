import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { ServiceProcessStep } from '../data/services';
import { TiltCard3D } from './TiltCard3D';

interface ServiceWorkflowScrollProps {
  steps: ServiceProcessStep[];
}

/**
 * Scroll-drawing execution timeline tailored specifically to each service.
 */
export const ServiceWorkflowScroll: React.FC<ServiceWorkflowScrollProps> = ({ steps }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 82%', 'end 62%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <div ref={ref} className="relative mt-12">
      {/* Desktop horizontal rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-[21px] hidden h-[2px] bg-white/15 lg:block"
      >
        <motion.div
          style={{ scaleX }}
          className="bg-brand-progress h-full w-full origin-left"
        />
      </div>

      {/* Mobile vertical rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-[2px] bg-white/15 lg:hidden"
      >
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-gradient-to-b from-brand via-brand to-gold"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <motion.div
            key={step.phase}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-14 lg:pl-0"
          >
            <div className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-ink font-mono text-xs font-bold text-gold lg:static lg:mb-6">
              {step.phase}
            </div>

            <TiltCard3D maxTilt={4}>
              <div className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.045] p-6 transition-colors hover:border-gold/55 hover:bg-white/[0.08]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Step {step.phase}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

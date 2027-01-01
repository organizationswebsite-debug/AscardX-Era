import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/company';
import { TiltCard3D } from './TiltCard3D';

export const InteractiveProcess3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 82%', 'end 62%'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <div ref={containerRef} className="relative mt-14">
      {/* Desktop Horizontal Scroll-Drawing Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-[21px] hidden h-[2px] bg-white/15 lg:block"
      >
        <motion.div
          style={{ scaleX }}
          className="bg-brand-progress h-full w-full origin-left"
        />
      </div>

      {/* Mobile Vertical Scroll-Drawing Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-[2px] bg-white/15 lg:hidden"
      >
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-gradient-to-b from-brand via-brand to-gold"
        />
      </div>

      <div className="grid gap-7 lg:grid-cols-4">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-14 lg:pl-0"
          >
            <div className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-ink font-mono text-xs font-bold text-gold lg:static lg:mb-6">
              {item.step}
            </div>

            <TiltCard3D maxTilt={4}>
              <div className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.045] p-6 transition-colors hover:border-gold/50 hover:bg-white/[0.08]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Phase {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-brand-200">{item.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

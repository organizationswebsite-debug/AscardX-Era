import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STORAGE_KEY = 'ascardx-visited';

/**
 * First-visit-only cinematic splash loader.
 * Once completed, sets localStorage flag so returning visits open immediately.
 */
export const SplashLoader: React.FC = () => {
  const [show, setShow] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!show) return;

    // Lock body scroll briefly during intro shutter
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, '1');
        } catch {
          // ignore storage errors
        }
        setTimeout(() => {
          setShow(false);
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="ascardx-splash"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
          role="status"
          aria-label="Loading AscardX Era"
        >
          {/* Subtle architectural grid */}
          <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-35" />

          <div className="relative flex flex-col items-center px-6 text-center">
            {/* Self-drawing AscardX Emblem */}
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.04]"
            >
              <svg viewBox="0 0 48 48" className="h-14 w-14" fill="none" aria-hidden="true">
                <motion.path
                  d="M24 8L9 40h6l3-6.5h12L33 40h6L24 8zm-3.2 19.5L24 20l3.2 7.5h-6.4z"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  fill="rgba(255,255,255,0.08)"
                  initial={{ pathLength: 0, fillOpacity: 0 }}
                  animate={{ pathLength: 1, fillOpacity: 1 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  cx="36.5"
                  cy="12"
                  r="3.2"
                  fill="#FACC15"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.65, type: 'spring', stiffness: 400, damping: 18 }}
                />
                <motion.path
                  d="M16 41h16"
                  stroke="#087BFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.55, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </motion.div>

            {/* Brand Wordmark */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              AscardX <span className="text-gold">Era</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-slate-300"
            >
              Innovation · Intelligence · Impact
            </motion.p>

            {/* Progress Bar + Percentage */}
            <div className="mt-8 w-56">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="bg-brand-progress h-full transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>MOAZ GROUP</span>
                <span className="font-semibold text-gold">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Bottom Blue/Gold Accent Strip */}
          <div className="bg-brand-progress absolute bottom-0 left-0 right-0 h-[4px]" aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/company';
import { Reveal } from '../components/Reveal';
import { TiltCard3D } from '../components/TiltCard3D';

const PLACEHOLDER_SLOTS = [
  { index: '01', label: 'Verified Client Review — Slot 01', category: 'Web / Software Engagement' },
  { index: '02', label: 'Verified Client Review — Slot 02', category: 'AI / Automation Engagement' },
  { index: '03', label: 'Verified Client Review — Slot 03', category: 'Design / Branding Engagement' },
];

export const TestimonialsPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Company · Testimonials</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Verified Client Feedback, Built on Honesty
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            At {COMPANY.name}, trust starts with transparency. This page is reserved strictly for
            authentic, approved reviews from real clients — never fabricated quotes or invented ratings.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-site">
          <div className="flex flex-col gap-4 rounded-2xl border border-gold/60 bg-gold-50 p-6 sm:flex-row sm:items-start">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-ink">
              <Info className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                No Unverified Testimonials Published
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                We intentionally omit placeholder praise or fictional star ratings. Verified client
                quotes, names, and organizations will appear in the slots below only after explicit
                client approval.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-3">
            {PLACEHOLDER_SLOTS.map((slot, idx) => (
              <Reveal key={slot.index} delay={idx * 0.06}>
                <TiltCard3D maxTilt={4}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-slate-200">
                          <MessageSquareQuote className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-400">
                          REV.{slot.index}
                        </span>
                      </div>

                      <p className="mt-6 font-mono text-xs text-slate-500">
                        [{slot.label} — To Be Added Upon Client Approval]
                      </p>
                      <p className="mt-3 text-sm italic leading-relaxed text-slate-400">
                        “Authentic feedback reflecting project communication, technical quality, and
                        business clarity will be displayed here once verified.”
                      </p>
                    </div>

                    <div className="mt-7 border-t border-slate-200 pt-4">
                      <p className="font-display text-xs font-bold text-ink">
                        [Verified Client Name &amp; Role]
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{slot.category}</p>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="bg-blue-accent-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-8 text-white shadow-panel-soft lg:flex-row lg:items-center lg:p-11">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  <ShieldCheck className="h-4 w-4" />
                  Work With Us
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  Ready to Start a Transparent Partnership?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Already collaborated with AscardX Era and want to share approved feedback, or
                  looking to discuss a new project? Reach out directly.
                </p>
              </div>
              <Link to="/contact" className="btn-gold shrink-0">
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

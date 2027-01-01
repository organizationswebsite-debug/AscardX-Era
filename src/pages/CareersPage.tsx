import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Info, Rocket, Sparkles, Users } from 'lucide-react';
import { COMPANY } from '../data/company';
import { Reveal } from '../components/Reveal';
import { TeamSection } from '../components/TeamSection';
import { TiltCard3D } from '../components/TiltCard3D';

const CULTURE_PILLARS = [
  {
    icon: Rocket,
    title: 'Continuous Learning',
    desc: 'A mindset focused on evolving engineering, design, and strategic skills alongside modern technology.',
  },
  {
    icon: Users,
    title: 'Collaborative Execution',
    desc: 'Clear role ownership and open cross-disciplinary collaboration across development, design, and strategy.',
  },
  {
    icon: Sparkles,
    title: 'Craft & Accountability',
    desc: 'High expectations for honesty, clean communication, thoughtful execution, and maintainable output.',
  },
];

const DISCIPLINES = [
  'Web & Full-Stack Engineering',
  'UI/UX & Brand Design',
  'AI & Workflow Automation',
  'Mobile App Development',
  'Digital Marketing & SEO',
  'IT Consulting & Strategy',
];

export const CareersPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Company · Careers</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Build Meaningful Technology With Future Tech Leaders
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            At {COMPANY.name} ({COMPANY.parentOrganization}), we value curiosity, professionalism,
            integrity, and practical problem solving.
          </p>
        </div>
      </section>

      {/* Culture Pillars */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Culture &amp; Environment
            </p>
            <h2 className="section-heading mt-2">What Shapes Our Team Mindset</h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CULTURE_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <TiltCard3D maxTilt={4}>
                    <div className="surface-card flex h-full flex-col p-7">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-gold">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </TiltCard3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Structure */}
      <TeamSection variant="careers" />

      {/* Open Roles Placeholder (Strictly Honest — Zero Fabricated Vacancies) */}
      <section
        id="open-positions"
        className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/75 py-16 lg:py-20"
      >
        <div className="container-site">
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 lg:p-11">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-3 py-1 font-mono text-[11px] font-bold text-ink">
                  <Briefcase className="h-3.5 w-3.5" />
                  Open Positions
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                  [Verified Job Openings — To Be Published Here]
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  We do not publish unverified or placeholder job listings. Even when formal roles
                  aren’t listed, thoughtful builders, designers, and strategists are welcome to
                  share a general expression of interest.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {DISCIPLINES.map((d) => (
                    <span
                      key={d}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-ink"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <Link to="/contact?type=general" className="btn-primary shrink-0">
                Send General Interest
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 flex items-start gap-2.5 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 ring-1 ring-slate-200/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                Looking for our free student workshops rather than employment? Those are hosted as a
                separate community initiative under{' '}
                <Link to="/initiatives" className="font-semibold text-brand underline">
                  Educational Initiatives
                </Link>
                .
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

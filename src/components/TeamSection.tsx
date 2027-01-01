import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info, Mail, UserRound } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/team';
import { Reveal } from './Reveal';
import { TiltCard3D } from './TiltCard3D';

interface TeamSectionProps {
  variant?: 'about' | 'careers';
}

export const TeamSection: React.FC<TeamSectionProps> = ({ variant = 'about' }) => {
  const isCareers = variant === 'careers';

  return (
    <section
      id="team"
      className={`scroll-mt-24 py-16 lg:py-20 ${
        isCareers ? 'border-t border-slate-200/80 bg-white' : 'border-t border-slate-200/80 bg-white'
      }`}
    >
      <div className="container-site">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {isCareers ? 'The People & Roles' : 'Leadership & Core Team'}
            </p>
            <h2 className="section-heading mt-2">
              {isCareers
                ? 'Disciplines You’ll Collaborate With'
                : 'A Multi-Disciplinary Team Structure'}
            </h2>
            <p className="section-lead mt-3">
              {isCareers
                ? 'Every project brings together engineering, design, automation, growth, and strategy roles working on one unified operating system.'
                : 'AscardX Era organizes delivery across focused leadership and specialist roles spanning technology, design, growth, and advisory.'}
            </p>
          </div>

          {!isCareers ? (
            <Link
              to="/careers"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-600"
            >
              Explore Careers
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <a href="#open-positions" className="btn-dark shrink-0">
              View Opportunities
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </Reveal>

        {/* Subtle Honesty / Placeholder Banner */}
        <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-gold/50 bg-gold-50 p-4 text-xs leading-relaxed text-slate-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
          <span>
            <strong>Verified Profiles Pending:</strong> Individual team member names, headshots,
            and LinkedIn links are left as clearly marked placeholders in{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-ink ring-1 ring-slate-200">
              src/data/team.ts
            </code>{' '}
            so real details can be published without inventing identities.
          </span>
        </div>

        {/* Team Cards Grid */}
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delay={Math.min(idx * 0.04, 0.2)}>
              <TiltCard3D maxTilt={4}>
                <article className="group surface-card relative flex h-full flex-col overflow-hidden p-6 hover:border-brand/50 hover:shadow-card-hover">
                  {/* Top Blue→Yellow Scanline */}
                  <span
                    aria-hidden="true"
                    className="bg-brand-progress absolute left-0 right-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    {/* Avatar / Photo Slot */}
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-ink text-gold ring-2 ring-slate-100 transition-transform duration-300 group-hover:scale-105">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <UserRound className="h-7 w-7" />
                        </div>
                      )}
                    </div>

                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 transition-colors group-hover:bg-gold group-hover:text-ink">
                      {member.code}
                    </span>
                  </div>

                  <div className="mt-5 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">
                      {member.department}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">
                      {member.role}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        member.isPlaceholder ? 'font-mono text-slate-400' : 'text-slate-700'
                      }`}
                    >
                      {member.name}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {member.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {member.linkedinUrl ? (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.role} LinkedIn`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand hover:text-brand"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          title="Verified LinkedIn link to be added"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-slate-200 text-slate-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </span>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.role}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand hover:text-brand"
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

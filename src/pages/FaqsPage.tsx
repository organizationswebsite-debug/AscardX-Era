import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { COMPANY } from '../data/company';
import { Reveal } from '../components/Reveal';
import { ServiceFAQAccordion } from '../components/ServiceFAQAccordion';

type FaqCategory = 'All' | 'Company' | 'Services' | 'Process' | 'Technical' | 'Initiatives';

interface FaqItem {
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Company',
  'Services',
  'Process',
  'Technical',
  'Initiatives',
];

const FAQ_LIST: FaqItem[] = [
  {
    category: 'Company',
    question: 'What is AscardX Era and how does it relate to Moaz Group of Companies?',
    answer:
      'AscardX Era is an Information Technology and Digital Solutions company operating under Moaz Group of Companies. We help businesses, startups, entrepreneurs, and organizations transform ideas into practical, scalable digital solutions.',
  },
  {
    category: 'Company',
    question: 'Does AscardX Era work with both local and international clients?',
    answer:
      'Yes. We aim to position AscardX Era as a modern corporate technology partner serving both local and international businesses through structured digital communication.',
  },
  {
    category: 'Services',
    question: 'How many core services does AscardX Era provide?',
    answer:
      'We offer 12 commercial technology and digital services grouped into Engineering & AI, Design & Brand, Growth & Marketing, and Strategy & Enterprise — each with its own dedicated blueprint page explaining purpose, benefits, capabilities, and workflows.',
  },
  {
    category: 'Services',
    question: 'Can we combine multiple services into one unified project?',
    answer:
      'Yes. Many organizations combine complementary disciplines — for example Brand Identity, UI/UX Design, Web Development, SEO, and CRM workflow alignment — under one cohesive technology direction.',
  },
  {
    category: 'Services',
    question: 'When should we choose custom software instead of WordPress or ready-made tools?',
    answer:
      'WordPress fits content-managed sites well. Custom software is better suited when your organization requires unique approval logic, centralized internal records, custom role-based permissions, or tailored workflow automation.',
  },
  {
    category: 'Process',
    question: 'How does an engagement move from initial inquiry to delivery?',
    answer:
      'We follow a four-phase workflow: (1) Discovery & Alignment, (2) Architecture & Experience Design, (3) Engineering & Implementation, and (4) Launch & Continuous Evolution.',
  },
  {
    category: 'Process',
    question: 'How does AscardX Era organize inquiries, leads, and projects internally?',
    answer:
      'AscardX Era uses a centralized internal CRM & company management platform (AscardX Era CRM) with role-based access to organize queries, leads, projects, and team coordination.',
  },
  {
    category: 'Technical',
    question: 'Are websites and applications built to be mobile responsive?',
    answer:
      'Yes. Every web and UI implementation follows responsive layout principles across mobile phones, tablets, laptops, and desktop displays.',
  },
  {
    category: 'Technical',
    question: 'Do you guarantee #1 search rankings or viral marketing results?',
    answer:
      'No. Search rankings and audience growth involve external algorithms and competition. We strictly practice ethical, sustainable SEO and structured digital marketing rather than making unrealistic guarantees.',
  },
  {
    category: 'Technical',
    question: 'Can our website connect directly with our CRM or external APIs?',
    answer:
      'Yes. Forms and workflows can be wired cleanly to REST APIs, webhooks, CRM endpoints, or email services according to your platform requirements.',
  },
  {
    category: 'Initiatives',
    question: 'Is AscardX Era an academy or educational institution?',
    answer:
      'No. AscardX Era is a commercial Information Technology & Digital Solutions company. Our free educational workshops and learning initiatives operate strictly as a separate community effort to help students build practical digital skills.',
  },
];

export const FaqsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_LIST.filter((item) => {
      const catOk = activeCategory === 'All' || item.category === activeCategory;
      const searchOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [activeCategory, query]);

  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Company · FAQ&apos;s</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Clear, honest answers about {COMPANY.name}, our 12 commercial services, how we work,
            and how our separate community initiatives are structured.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/60 py-16 lg:py-20">
        <div className="container-site max-w-4xl">
          {/* Search & Category Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. CRM, WordPress, SEO, workshops)..."
                className="input-field !rounded-2xl !py-3.5 !pl-11"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-ink bg-ink text-gold'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal>
            {filtered.length > 0 ? (
              <ServiceFAQAccordion
                faqs={filtered.map((f) => ({
                  question: f.question,
                  answer: f.answer,
                }))}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-display text-lg font-bold text-ink">No matching questions found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Try another keyword or reach out directly with your question.
                </p>
              </div>
            )}
          </Reveal>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold">Still have a question?</h2>
              <p className="mt-1 text-sm text-slate-300">
                Share your requirements or inquiry and we’ll respond clearly.
              </p>
            </div>
            <Link to="/contact" className="btn-gold shrink-0">
              Ask Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

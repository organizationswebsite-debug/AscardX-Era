import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Info,
  LoaderCircle,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { Reveal } from '../components/Reveal';

type InquiryType = 'project' | 'partnership' | 'general' | 'initiative';

const INQUIRY_LABELS: Record<InquiryType, string> = {
  project: 'Project Inquiry',
  partnership: 'Strategic Partnership',
  general: 'General Inquiry',
  initiative: 'Educational Initiative',
};

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';
  const initialTypeParam = searchParams.get('type') as InquiryType | null;
  const initialType: InquiryType =
    initialTypeParam && initialTypeParam in INQUIRY_LABELS ? initialTypeParam : 'project';

  const [inquiryType, setInquiryType] = useState<InquiryType>(initialType);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(initialService);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) setServiceSlug(initialService);
  }, [initialService]);

  const selectedServiceName =
    SERVICES.find((s) => s.slug === serviceSlug)?.name ?? 'Not specified / Multiple services';

  const formattedSummary = [
    `AscardX Era — ${INQUIRY_LABELS[inquiryType]}`,
    `Name: ${name}`,
    organization ? `Organization: ${organization}` : null,
    `Email: ${email}`,
    phone ? `Phone / WhatsApp: ${phone}` : null,
    inquiryType !== 'initiative' ? `Service of Interest: ${selectedServiceName}` : null,
    ``,
    `Message:`,
    message,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and inquiry details.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          name,
          organization,
          email,
          phone,
          service: inquiryType === 'initiative' ? '' : selectedServiceName,
          message,
        }),
      });
      const result: unknown = await response.json();
      const responseError =
        typeof result === 'object' &&
        result !== null &&
        'error' in result &&
        typeof result.error === 'string'
          ? result.error
          : null;

      if (!response.ok) {
        setError(responseError ?? 'We could not send your inquiry. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setError('We could not reach the mail service. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setCopied(false);
  };

  return (
    <div className="bg-white">
      <section className="bg-dark-studio relative overflow-hidden py-20 text-white lg:py-24">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="container-site relative">
          <p className="eyebrow-light">Contact &amp; Inquiries</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Let’s Discuss Your Digital Goals
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Whether you are exploring a custom software build, brand identity system, digital
            strategy, or long-term technology partnership, share your requirements below.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/60 py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-ink">
                        Inquiry Sent
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        Thank you for contacting AscardX Era. We’ve received your inquiry and sent
                        a confirmation email to {email}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-brand/25 bg-brand-50 p-4 text-xs leading-relaxed text-slate-700">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>
                      A formatted copy of your inquiry is below. We’ll be in touch as soon as
                      possible.
                    </span>
                  </div>

                  <pre className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
                    {formattedSummary}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={handleCopy} className="btn-primary">
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Summary Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Inquiry Summary
                        </>
                      )}
                    </button>
                    <button type="button" onClick={resetForm} className="btn-secondary">
                      Start Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Business Inquiry Form
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Select an inquiry type and provide key details to help us understand your
                      requirements.
                    </p>
                  </div>

                  <div>
                    <span className="label-field">Inquiry Type</span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {(Object.keys(INQUIRY_LABELS) as InquiryType[]).map((type) => {
                        const active = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-ink bg-ink text-gold'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-ink/40'
                            }`}
                          >
                            {INQUIRY_LABELS[type]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="label-field">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="label-field">
                        Company / Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="label-field">
                        Work or Personal Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="label-field">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Optional"
                        className="input-field"
                      />
                    </div>
                  </div>

                  {inquiryType !== 'initiative' && (
                    <div>
                      <label htmlFor="contact-service" className="label-field">
                        Primary Service of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={serviceSlug}
                        onChange={(e) => setServiceSlug(e.target.value)}
                        className="input-field"
                      >
                        <option value="">Not sure yet / Multiple services</option>
                        {SERVICES.map((service) => (
                          <option key={service.slug} value={service.slug}>
                            {service.index} — {service.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-message" className="label-field">
                      Project or Inquiry Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your goals, timeline expectations, or questions..."
                      className="input-field resize-y"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                    </button>
                    <p className="text-[11px] text-slate-500">
                      You’ll receive an email confirmation after submitting.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="space-y-6 lg:col-span-5">
            <div className="surface-card p-6 sm:p-7">
              <p className="eyebrow">Verified Details &amp; Placeholders</p>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">
                Official Contact Information
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Placeholder fields mark contact details that should be replaced with verified
                AscardX Era records prior to production launch.
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <p className="text-xs font-semibold text-ink">Official Website</p>
                    <a
                      href={COMPANY.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand hover:underline"
                    >
                      https://www.ascardxera.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold text-ink">Business Email</p>
                    <p className="font-mono text-xs text-slate-500">
                      {COMPANY.contactPlaceholders.email}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold text-ink">Contact Number</p>
                    <p className="font-mono text-xs text-slate-500">
                      {COMPANY.contactPlaceholders.phone}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold text-ink">Office Location</p>
                    <p className="font-mono text-xs text-slate-500">
                      {COMPANY.contactPlaceholders.location}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold text-ink">Business Hours</p>
                    <p className="font-mono text-xs text-slate-500">
                      {COMPANY.contactPlaceholders.hours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-blue-accent-panel rounded-2xl p-6 text-white shadow-panel-soft sm:p-7">
              <div className="flex items-center gap-2 text-gold">
                <Lock className="h-4 w-4" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Team Operations
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold">
                Looking for the Internal CRM?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                AscardX Era team members can sign in with their work account to manage queries,
                leads, projects, and departmental workflows.
              </p>
              <a
                href={COMPANY.crmPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-5 !px-4 !py-2.5 !text-xs"
              >
                Open AscardX Era CRM
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

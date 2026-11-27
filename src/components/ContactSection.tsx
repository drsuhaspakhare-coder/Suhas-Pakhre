import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Award, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { isValidEmailInput } from '../utils/security';
import SocialLinks from './SocialLinks';
import ScrollReveal, { SectionReveal } from './ScrollReveal';

interface InquiryFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: InquiryFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const { contactInfo } = usePortfolio();
  const [form, setForm] = useState<InquiryFormState>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>(
    {}
  );
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);
  const emailTimerRef = useRef<number | null>(null);
  const inquiryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
      if (inquiryTimerRef.current !== null) window.clearTimeout(inquiryTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopiedEmail(true);
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
      emailTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable; mailto link remains active
    }
  };

  const formatInquiryText = (data: InquiryFormState) =>
    [
      `To: ${PROFILE.name} (${contactInfo.email})`,
      `From: ${data.name.trim()} <${data.email.trim()}>`,
      `Subject: ${data.subject.trim()}`,
      '',
      data.message.trim(),
    ].join('\n');

  const validateForm = (data: InquiryFormState) => {
    const errors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!data.name.trim()) {
      errors.name = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!isValidEmailInput(data.email)) {
      errors.email = 'Please enter a valid email address (for example, name@domain.com).';
    }
    if (!data.subject.trim()) {
      errors.subject = 'Please specify the subject of your academic inquiry.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      errors.message = 'Please enter a brief message of at least 10 characters.';
    }
    return errors;
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const errors = validateForm(form);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setSubmitStatus({
        type: 'error',
        message: 'Please correct the highlighted required fields before continuing.',
      });
      return;
    }

    try {
      const subjectParam = encodeURIComponent(`[Portfolio Inquiry] ${form.subject.trim()}`);
      const bodyParam = encodeURIComponent(
        `Sender Name: ${form.name.trim()}\nSender Email: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      const mailtoUri = `mailto:${contactInfo.email}?subject=${subjectParam}&body=${bodyParam}`;

      const link = document.createElement('a');
      link.href = mailtoUri;
      link.click();

      setSubmitStatus({
        type: 'success',
        message:
          'Your inquiry has been validated and prepared in your default email client. Because this static site has no server backend, please review and send the drafted email—or copy the formatted message below.',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Unable to launch an email client automatically. Please email the office address directly or copy your formatted message below.',
      });
    }
  };

  const handleCopyInquiry = async () => {
    const errors = validateForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitStatus({
        type: 'error',
        message: 'Please complete all required fields before copying your inquiry.',
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(formatInquiryText(form));
      setCopiedInquiry(true);
      if (inquiryTimerRef.current !== null) window.clearTimeout(inquiryTimerRef.current);
      inquiryTimerRef.current = window.setTimeout(() => setCopiedInquiry(false), 2400);
      setSubmitStatus({
        type: 'success',
        message:
          'Formatted inquiry copied to your clipboard. Paste it into your email client addressed to the institutional office.',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Clipboard access is unavailable in this browser. Please use the direct email link instead.',
      });
    }
  };

  const cleanPhone = contactInfo.phone.trim();
  const telHref = cleanPhone.replace(/[^+\d]/g, '');

  return (
    <SectionReveal id="contact" className="py-14 sm:py-16 lg:py-20 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
            13 · Academic Inquiries
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mt-1.5 tracking-tight text-balance">
            Contact &amp; <span className="gold-text-gradient">Institutional Office</span>
          </h2>
          <p className="text-sm text-ink-100 mt-1.5">
            Direct office details for doctoral supervision, keynote invitations, consultancy, and
            academic collaboration
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Verified Institutional Office Details */}
          <ScrollReveal
            delay={0.04}
            className="lg:col-span-5 glass-navy rounded-xl p-5 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-gold-300 mt-1">{PROFILE.designationLine}</p>
              </div>

              <div className="space-y-4 text-sm text-ink-100 pt-2 border-t border-gold-500/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-1" strokeWidth={1.6} />
                  <span className="leading-relaxed">{contactInfo.address}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="break-all text-white hover:text-gold-300 transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    aria-label="Copy official email address"
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gold-500/25 text-xs font-medium text-gold-300 hover:border-gold-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {cleanPhone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                    {telHref.length >= 6 ? (
                      <a
                        href={`tel:${telHref}`}
                        className="text-white hover:text-gold-300 transition-colors tabular-nums"
                      >
                        {cleanPhone}
                      </a>
                    ) : (
                      <span className="tabular-nums">{cleanPhone}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gold-500/15 text-xs sm:text-sm text-ink-100">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                  <span>Ph.D. Guidance (SPPU) · Management &amp; Commerce</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                  <span>Keynote Talks, Consultancy &amp; NAAC Governance</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gold-500/15 space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-500">
                Verified Profile
              </p>
              <SocialLinks size="md" showLabels />
            </div>
          </ScrollReveal>

          {/* Direct Academic Inquiry Form (Validated Client-Side Email Composer) */}
          <ScrollReveal
            delay={0.08}
            className="lg:col-span-7 glass-navy rounded-xl p-5 sm:p-8 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-1.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-500">
                Direct Inquiry
              </span>
              <h3 className="font-serif text-xl font-semibold text-white">
                Compose an Academic Message
              </h3>
              <p className="text-xs sm:text-sm text-ink-100">
                Validates your inquiry and prepares an addressed email directly in your email
                application (no external server storage).
              </p>
            </div>

            <form onSubmit={handleInquirySubmit} noValidate className="space-y-4">
              {submitStatus && (
                <div
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                  className={`rounded-lg px-4 py-3 text-xs sm:text-sm leading-relaxed border ${
                    submitStatus.type === 'error'
                      ? 'bg-red-950/75 border-red-400/50 text-red-100'
                      : 'bg-emerald-950/70 border-emerald-400/45 text-emerald-100'
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs text-gold-300 mb-1.5">
                    Full Name <span className="text-gold-500">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={form.name}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'inquiry-name-error' : undefined}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                    }}
                    placeholder="Prof. / Dr. / Mr. / Ms."
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/50 focus:outline-none focus:border-gold-500"
                  />
                  {fieldErrors.name && (
                    <p id="inquiry-name-error" className="text-xs text-red-300 mt-1">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="block text-xs text-gold-300 mb-1.5">
                    Email Address <span className="text-gold-500">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={form.email}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'inquiry-email-error' : undefined}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                    }}
                    placeholder="your.name@institution.edu"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/50 focus:outline-none focus:border-gold-500"
                  />
                  {fieldErrors.email && (
                    <p id="inquiry-email-error" className="text-xs text-red-300 mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-subject" className="block text-xs text-gold-300 mb-1.5">
                  Subject <span className="text-gold-500">*</span>
                </label>
                <input
                  id="inquiry-subject"
                  type="text"
                  required
                  value={form.subject}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'inquiry-subject-error' : undefined}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (fieldErrors.subject)
                      setFieldErrors({ ...fieldErrors, subject: undefined });
                  }}
                  placeholder="Ph.D. Guidance / Keynote Invitation / Academic Collaboration"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/50 focus:outline-none focus:border-gold-500"
                />
                {fieldErrors.subject && (
                  <p id="inquiry-subject-error" className="text-xs text-red-300 mt-1">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block text-xs text-gold-300 mb-1.5">
                  Message <span className="text-gold-500">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={form.message}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'inquiry-message-error' : undefined}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (fieldErrors.message)
                      setFieldErrors({ ...fieldErrors, message: undefined });
                  }}
                  placeholder="Please share details of your academic, research, or institutional inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-navy-900 border border-gold-500/25 text-sm text-white placeholder-ink-100/50 focus:outline-none focus:border-gold-500 resize-y"
                />
                {fieldErrors.message && (
                  <p id="inquiry-message-error" className="text-xs text-red-300 mt-1">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gold-500 text-navy-950 font-semibold text-sm hover:bg-gold-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email Client</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyInquiry()}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gold-500/35 text-gold-300 font-medium text-sm hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedInquiry ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Inquiry</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Formatted Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </SectionReveal>
  );
}

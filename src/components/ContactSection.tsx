import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Award,
  Check,
  Copy,
  Edit3,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolio, type EditableContact } from '../context/PortfolioContext';
import { isSafeHttpUrl, isValidEmailInput } from '../utils/security';
import ScrollReveal, { SectionReveal } from './ScrollReveal';

export default function ContactSection() {
  const { contactInfo, updateContactInfo } = usePortfolio();
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [draftContact, setDraftContact] = useState<EditableContact>(contactInfo);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleSaveContact = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const emailCandidate = draftContact.email.trim();
    if (!isValidEmailInput(emailCandidate)) {
      setFormError('Please enter a valid institutional email address.');
      return;
    }

    const socialFields: Array<{ label: string; value: string }> = [
      { label: 'Instagram', value: draftContact.instagram.trim() },
      { label: 'LinkedIn', value: draftContact.linkedin.trim() },
      { label: 'YouTube', value: draftContact.youtube.trim() },
      { label: 'X / Twitter', value: draftContact.twitter.trim() },
    ];

    for (const field of socialFields) {
      if (field.value && !isSafeHttpUrl(field.value)) {
        setFormError(`${field.label} link must start with https:// or http://.`);
        return;
      }
    }

    updateContactInfo({
      email: emailCandidate,
      phone: draftContact.phone.trim(),
      address: draftContact.address.trim() || PROFILE.contact.address,
      linkedin: draftContact.linkedin.trim(),
      youtube: draftContact.youtube.trim(),
      twitter: draftContact.twitter.trim(),
      instagram: draftContact.instagram.trim(),
    });
    setIsEditingContact(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto anchor remains active
    }
  };

  const cleanPhone = contactInfo.phone.trim();
  const telHref = cleanPhone.replace(/[^+\d]/g, '');

  const activeSocials = [
    { label: 'Instagram', url: isSafeHttpUrl(contactInfo.instagram), icon: Instagram },
    { label: 'LinkedIn', url: isSafeHttpUrl(contactInfo.linkedin), icon: Linkedin },
    { label: 'YouTube', url: isSafeHttpUrl(contactInfo.youtube), icon: Youtube },
    { label: 'X / Twitter', url: isSafeHttpUrl(contactInfo.twitter), icon: Twitter },
  ].filter((item): item is { label: string; url: string; icon: typeof Instagram } =>
    Boolean(item.url)
  );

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
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <ScrollReveal
            delay={0.04}
            className="lg:col-span-7 glass-navy rounded-xl p-5 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <div className="flex flex-col min-[420px]:flex-row items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="text-sm text-gold-300 mt-1">{PROFILE.designationLine}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDraftContact(contactInfo);
                    setFormError(null);
                    setIsEditingContact((prev) => !prev);
                  }}
                  aria-label="Edit contact information"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold-500/30 text-xs font-medium text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingContact ? 'Cancel' : 'Edit Info'}</span>
                </button>
              </div>

              {isEditingContact ? (
                <form onSubmit={handleSaveContact} className="space-y-3.5 pt-1">
                  {formError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-950/75 border border-red-400/50 px-3 py-2 text-xs text-red-100"
                    >
                      {formError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">Office Email</label>
                      <input
                        type="email"
                        required
                        value={draftContact.email}
                        onChange={(e) => setDraftContact({ ...draftContact, email: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">
                        Office Phone (optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 ..."
                        value={draftContact.phone}
                        onChange={(e) => setDraftContact({ ...draftContact, phone: e.target.value })}
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gold-300 mb-1">
                      Institutional Address
                    </label>
                    <input
                      type="text"
                      required
                      value={draftContact.address}
                      onChange={(e) =>
                        setDraftContact({ ...draftContact, address: e.target.value })
                      }
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://instagram.com/..."
                        value={draftContact.instagram}
                        onChange={(e) =>
                          setDraftContact({ ...draftContact, instagram: e.target.value })
                        }
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={draftContact.linkedin}
                        onChange={(e) =>
                          setDraftContact({ ...draftContact, linkedin: e.target.value })
                        }
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">
                        YouTube URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://youtube.com/..."
                        value={draftContact.youtube}
                        onChange={(e) =>
                          setDraftContact({ ...draftContact, youtube: e.target.value })
                        }
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gold-300 mb-1">
                        X / Twitter URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://x.com/..."
                        value={draftContact.twitter}
                        onChange={(e) =>
                          setDraftContact({ ...draftContact, twitter: e.target.value })
                        }
                        className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-navy-900 border border-gold-500/30 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="min-h-[42px] px-5 py-2 rounded-lg bg-gold-500 text-navy-950 text-xs font-semibold hover:bg-gold-300 transition-colors cursor-pointer"
                  >
                    Save Contact Details
                  </button>
                </form>
              ) : (
                <div className="space-y-4 text-sm text-ink-100">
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
                      className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gold-500/25 text-xs font-medium text-gold-300 hover:border-gold-500 hover:text-white transition-colors cursor-pointer"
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
              )}
            </div>

            {activeSocials.length > 0 ? (
              <div className="pt-4 border-t border-gold-500/15 flex flex-wrap items-center gap-3">
                {activeSocials.map(({ label, url, icon: Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gold-500/30 text-xs font-medium text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            ) : (
              <p className="pt-4 border-t border-gold-500/15 text-xs text-ink-100/75 leading-relaxed">
                Use “Edit Info” above to add an institutional office telephone number or official
                Instagram, LinkedIn, YouTube, and X profile links.
              </p>
            )}
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="lg:col-span-5 glass-navy rounded-xl p-5 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-500">
                  Collaboration
                </span>
                <h3 className="font-serif text-xl font-semibold text-white mt-1">
                  Academic &amp; Institutional Presence
                </h3>
              </div>

              <p className="text-sm text-ink-100 leading-relaxed">
                Director and Dean – Administration at {PROFILE.institution}, welcoming academic
                collaborations, doctoral guidance inquiries, conference keynotes, and institutional
                partnerships.
              </p>

              <div className="space-y-2.5 pt-3 border-t border-gold-500/15 text-xs sm:text-sm text-ink-100">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                  <span>Management, Commerce &amp; IT Research Supervision</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.6} />
                  <span>NAAC Governance, Institutional &amp; Keynote Leadership</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`mailto:${contactInfo.email}`}
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gold-500 text-navy-950 font-semibold text-xs sm:text-sm hover:bg-gold-300 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Email Institutional Office</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </SectionReveal>
  );
}

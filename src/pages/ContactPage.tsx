import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_CONTENT, HOW_WE_WORK, SITE_META } from '../data/siteContent';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') ?? '';

  const matchedService = CONTACT_CONTENT.formOptions.includes(
    initialServiceParam as (typeof CONTACT_CONTENT.formOptions)[number]
  )
    ? initialServiceParam
    : CONTACT_CONTENT.formOptions[0];

  const [name, setName] = useState('');
  const [service, setService] = useState<string>(matchedService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [status, setStatus] = useState<{
    type: 'idle' | 'success';
    waUrl?: string;
  }>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (
      initialServiceParam &&
      CONTACT_CONTENT.formOptions.includes(
        initialServiceParam as (typeof CONTACT_CONTENT.formOptions)[number]
      )
    ) {
      setService(initialServiceParam);
      setStatus({ type: 'idle' });
    }
  }, [initialServiceParam]);

  const buildWhatsAppUrl = () => {
    const greeting = name.trim()
      ? `Hi Magic Workx, I’m ${name.trim()}.`
      : 'Hi Magic Workx, I’m a potential client.';
    const interest = `I’m interested in: ${service}.`;
    const body = message.trim() ? ` ${message.trim()}` : '';
    return `https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(
      `${greeting} ${interest}${body}`
    )}`;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Enquiry: ${service}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    const bodyText = [
      name.trim() ? `Name: ${name.trim()}` : '',
      `Service needed: ${service}`,
      '',
      message.trim() ||
        'Hello Magic Workx team, I would like to discuss a project.',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${SITE_META.email}?subject=${subject}&body=${encodeURIComponent(
      bodyText
    )}`;
  };

  const validate = () => {
    const nextErrors: { name?: string; message?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!message.trim() || message.trim().length < 6) {
      nextErrors.message =
        'Please share a short note about your business or goal.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    const waUrl = buildWhatsAppUrl();
    setStatus({ type: 'success', waUrl });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* 1. DUAL-TONE SPLIT CONTACT STUDIO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-76px)]">
        {/* Left Panel: Deep Aubergine Direct Channels */}
        <div className="lg:col-span-5 bg-[#241629] text-[#F1EAE5] px-6 sm:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 lg:py-24 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-5">
              Magic Workx · Contact
            </p>
            <h1 className="font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(2.4rem,4.6vw,4.1rem)] overflow-hidden">
              <span className="page-hero-line block">
                {CONTACT_CONTENT.heading}
              </span>
            </h1>
            <p className="mt-6 text-[1.03rem] leading-[1.7] text-[#D6CCC6] max-w-[38ch]">
              {CONTACT_CONTENT.intro}
            </p>
          </div>

          <div className="mt-14 divide-y divide-[#49344C] border-y border-[#49344C]">
            <div className="py-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#C9BDB7] mb-2 flex items-center gap-2">
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#D09AA8]"
                  aria-hidden="true"
                />
                {SITE_META.whatsappLabel}
              </p>
              <a
                href={SITE_META.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-display text-[1.35rem] tracking-[-0.02em] text-[#F1EAE5] hover:text-[#D09AA8] transition-colors"
              >
                WhatsApp · {SITE_META.whatsappDisplay}
                <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="py-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#C9BDB7] mb-2 flex items-center gap-2">
                <Mail
                  className="h-3.5 w-3.5 text-[#D09AA8]"
                  aria-hidden="true"
                />
                {SITE_META.emailLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="font-display text-[1.12rem] sm:text-[1.22rem] tracking-[-0.015em] text-[#F1EAE5] hover:text-[#D09AA8] transition-colors break-all"
                >
                  {SITE_META.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#C9BDB7] border border-[#49344C] px-2.5 py-1 rounded-full transition-colors hover:border-[#F1EAE5] hover:text-[#F1EAE5] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#D09AA8]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="py-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#C9BDB7] mb-1.5 flex items-center gap-2">
                <MapPin
                  className="h-3.5 w-3.5 text-[#D09AA8]"
                  aria-hidden="true"
                />
                Location
              </p>
              <p className="text-[0.98rem] text-[#F1EAE5]">
                {SITE_META.serviceArea}
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel: Soft Ivory Editorial Enquiry Form */}
        <div className="lg:col-span-7 bg-[#F1EAE5] text-[#29252B] px-6 sm:px-10 lg:px-16 xl:px-24 py-14 sm:py-20 lg:py-24 flex items-center">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-[600px] space-y-9 reveal-block"
          >
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[#B98291] mb-2">
                Send an enquiry
              </p>
              <h2 className="font-display font-medium text-[clamp(1.65rem,2.6vw,2.2rem)] tracking-[-0.025em] text-[#241629]">
                Tell us what you are building
              </h2>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#594D5A] mb-2.5"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="w-full bg-transparent border-b border-[#C9BDB7] focus:border-[#49344C] pb-3 text-[1.06rem] text-[#241629] placeholder:text-[#83777E] outline-none transition-colors"
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-2 text-[0.84rem] text-[#8B3A4E]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#594D5A] mb-2.5"
              >
                Service needed
              </label>
              <select
                id="contact-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-transparent border-b border-[#C9BDB7] focus:border-[#49344C] pb-3 text-[1.06rem] text-[#241629] outline-none transition-colors cursor-pointer"
              >
                {CONTACT_CONTENT.formOptions.map((option) => (
                  <option key={option} value={option} className="bg-[#F1EAE5]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#594D5A] mb-2.5"
              >
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Tell us about your business or goal"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className="w-full bg-transparent border-b border-[#C9BDB7] focus:border-[#49344C] pb-3 text-[1.06rem] text-[#241629] placeholder:text-[#83777E] outline-none transition-colors resize-y"
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-2 text-[0.84rem] text-[#8B3A4E]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                className="group mw-btn-primary bg-[#241629] text-[#F1EAE5] text-[0.95rem] px-7 py-3.5 hover:bg-[#B98291] hover:text-[#241629] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {CONTACT_CONTENT.submitLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href={buildMailtoUrl()}
                className="editorial-link text-[0.9rem] font-medium text-[#241629] py-2 justify-center sm:justify-start"
              >
                {CONTACT_CONTENT.emailFallbackLabel}
              </a>
            </div>

            {status.type === 'success' && status.waUrl && (
              <div
                role="status"
                className="border-t border-[#C9BDB7] pt-5 text-[0.92rem] text-[#29252B]"
              >
                Your message is ready in WhatsApp. If a new tab did not open
                automatically,{' '}
                <a
                  href={status.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#A16A79] underline underline-offset-4"
                >
                  click here to open WhatsApp
                </a>
                .
              </div>
            )}

            <p className="text-[0.8rem] text-[#594D5A] leading-[1.55]">
              Submitting opens WhatsApp directly with your message pre-filled
              and ready to send — no hidden server or stored form data.
            </p>
          </form>
        </div>
      </section>

      {/* 2. MUTED STONE WASH — WHAT HAPPENS NEXT */}
      <section className="bg-[#E9E1DC] text-[#29252B] py-16 sm:py-20 border-t border-[#C9BDB7]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[#B98291] mb-2">
              {HOW_WE_WORK.heading}
            </p>
            <h2 className="font-display font-medium text-[clamp(1.6rem,2.6vw,2.15rem)] tracking-[-0.025em] text-[#241629]">
              {HOW_WE_WORK.subtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#C9BDB7] pt-8">
            {HOW_WE_WORK.steps.slice(0, 3).map((step) => (
              <div key={step.index}>
                <span className="font-mono text-[0.72rem] tracking-[0.14em] text-[#B98291]">
                  STEP {step.index}
                </span>
                <h3 className="mt-1.5 font-display font-medium text-[1.4rem] text-[#241629]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.94rem] leading-[1.6] text-[#594D5A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

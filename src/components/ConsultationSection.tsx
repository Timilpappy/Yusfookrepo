import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, User } from 'lucide-react';
import { ArrowRightLong } from './Icons';
import { SERVICES_LIST } from './ServicesSection';

const COMPANY_EMAIL = 'info@yusfookltd.com';

interface ConsultationSectionProps {
  preselectedService: string;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function ConsultationSection({
  preselectedService,
  nameInputRef,
}: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
      setError(null);
      setFallbackMailto(null);
    }
  }, [preselectedService]);

  const buildMailtoUrl = (data: {
    name: string;
    email: string;
    service: string;
    message: string;
  }) => {
    const subject = `Consultation Request: ${data.service} — ${data.name}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      '',
      'Message:',
      data.message || '(No additional message provided)',
    ].join('\n');
    return `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFallbackMailto(null);
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }

    const emailRegex = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!service) {
      setError('Please choose a service.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setService('');
        setMessage('');
        setWebsite('');
        return;
      }

      if (data.configured === false) {
        // Silent honeypot protection before forwarding externally
        if (website.trim().length > 0) {
          setSubmitted(true);
          return;
        }

        const fsResponse = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            service,
            message: trimmedMessage || '(No additional message provided)',
            _subject: `New Consultation Request: ${service} — ${trimmedName}`,
            _replyto: trimmedEmail,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const fsData = (await fsResponse.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };

        const isSuccess = fsData.success === true || fsData.success === 'true';
        const needsActivation =
          typeof fsData.message === 'string' && /activat/i.test(fsData.message);

        if (fsResponse.ok && isSuccess) {
          setSubmitted(true);
          setName('');
          setEmail('');
          setService('');
          setMessage('');
          setWebsite('');
          return;
        }

        if (needsActivation) {
          setError(
            `One-time setup sent: check the inbox (and spam folder) for ${COMPANY_EMAIL} and click "Activate Form". After that, every submission arrives automatically.`
          );
          setFallbackMailto(
            buildMailtoUrl({
              name: trimmedName,
              email: trimmedEmail,
              service,
              message: trimmedMessage,
            })
          );
          return;
        }

        setError(
          fsData.message ||
            `We could not deliver your request right now. Please send it directly to ${COMPANY_EMAIL} below.`
        );
        setFallbackMailto(
          buildMailtoUrl({
            name: trimmedName,
            email: trimmedEmail,
            service,
            message: trimmedMessage,
          })
        );
        return;
      }

      setError(
        data.error ||
          `We could not send your request right now. Please try again or email ${COMPANY_EMAIL} directly.`
      );
      setFallbackMailto(
        buildMailtoUrl({
          name: trimmedName,
          email: trimmedEmail,
          service,
          message: trimmedMessage,
        })
      );
    } catch {
      setError(
        'Unable to reach the mail service right now. You can send your request directly via your email app below.'
      );
      setFallbackMailto(
        buildMailtoUrl({
          name: trimmedName,
          email: trimmedEmail,
          service,
          message: trimmedMessage,
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="consultation" className="w-full bg-white py-[84px] md:py-[104px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-[38px] sm:text-[44px] font-bold leading-[1.16] text-[#FE9000] mb-7">
              Your Goals
              <br />
              Deserve the Right
              <br />
              Support
            </h2>
            <p className="text-[16.5px] sm:text-[17.5px] font-medium leading-[1.6] text-[#3F3F48] max-w-[350px]">
              Whether you need business advisory, investment guidance, or real-estate credit
              support, our team is ready to assist you. Tell us what you need help with, and we’ll
              respond with the best solution tailored to your goals.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#BDBDC7] rounded-[24px] p-7 sm:p-10 shadow-sm">
              <h3 className="text-[22px] sm:text-[24px] font-bold text-[#020320] mb-7">
                Request a Consultation
              </h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden honeypot field for spam protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="consultation-website">Website</label>
                  <input
                    id="consultation-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={name}
                      maxLength={120}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submitted) setSubmitted(false);
                        if (error) setError(null);
                      }}
                      placeholder="Your Name"
                      aria-label="Your Name"
                      className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000] transition-shadow"
                    />
                    <User
                      className="w-5 h-5 text-[#111118] fill-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      maxLength={200}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
                        if (error) setError(null);
                      }}
                      placeholder="Email Address"
                      aria-label="Email Address"
                      className="w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] focus:outline-2 focus:outline-[#FE9000] transition-shadow"
                    />
                    <Mail
                      className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="relative">
                  <select
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (submitted) setSubmitted(false);
                      if (error) setError(null);
                    }}
                    aria-label="Choose Services"
                    className={`w-full h-[54px] bg-[#EBEBEB] rounded-[14px] pl-5 pr-12 text-[15px] font-medium appearance-none cursor-pointer focus:outline-2 focus:outline-[#FE9000] transition-shadow ${
                      service ? 'text-[#020320]' : 'text-[#5B5B66]'
                    }`}
                  >
                    <option value="">Choose Services</option>
                    {SERVICES_LIST.map((item) => (
                      <option key={item.id} value={item.title} className="text-[#020320]">
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-5 h-5 text-[#111118] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <textarea
                    value={message}
                    maxLength={4000}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="How can we help you?"
                    aria-label="How can we help you?"
                    className="w-full h-[118px] bg-[#EBEBEB] rounded-[14px] p-5 text-[15px] font-medium text-[#020320] placeholder-[#5B5B66] resize-none focus:outline-2 focus:outline-[#FE9000] transition-shadow"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-[14px] font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-[12px] px-4 py-3 space-y-2.5"
                  >
                    <p>{error}</p>
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center gap-2 font-semibold text-[#020320] underline underline-offset-2 hover:text-[#B86200]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send directly to {COMPANY_EMAIL}</span>
                      </a>
                    )}
                  </div>
                )}

                {submitted && (
                  <p
                    role="status"
                    className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-[12px] px-4 py-3"
                  >
                    Thank you. Your consultation request has been sent to {COMPANY_EMAIL}—our team
                    will get back to you within 24 hours.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[54px] bg-[#FE9000] hover:bg-[#E58100] disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.995] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] flex items-center justify-center gap-3.5 shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
                >
                  <span>{isSubmitting ? 'SENDING REQUEST...' : 'GET CONSULTATION'}</span>
                  {!isSubmitting && <ArrowRightLong className="w-6 h-3.5" />}
                </button>

                <p className="pt-1 text-[14.5px] font-semibold text-[#3B3B45]">
                  Notifications go to {COMPANY_EMAIL}. We typically respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

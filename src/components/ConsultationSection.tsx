import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, User } from 'lucide-react';
import { ArrowRightLong } from './Icons';
import { SERVICES_LIST } from './ServicesSection';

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
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!service) {
      setError('Please choose a service.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setService('');
    setMessage('');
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submitted) setSubmitted(false);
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
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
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
                  <p role="alert" className="text-[14px] font-medium text-red-600">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p
                    role="status"
                    className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-[12px] px-4 py-3"
                  >
                    Thank you. Your consultation request has been received—our team will get back
                    to you within 24 hours.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-[54px] bg-[#FE9000] hover:bg-[#E58100] active:scale-[0.995] text-white font-semibold text-[13px] tracking-[0.04em] rounded-[14px] flex items-center justify-center gap-3.5 shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE9000]"
                >
                  <span>GET CONSULTATION</span>
                  <ArrowRightLong className="w-6 h-3.5" />
                </button>

                <p className="pt-1 text-[14.5px] font-semibold text-[#3B3B45]">
                  We typically respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

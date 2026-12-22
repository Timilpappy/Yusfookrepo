import React from 'react';

interface PartnerItem {
  name: string;
  mark: React.ReactNode;
}

function PartnerMark({ name }: { name: string }) {
  switch (name) {
    case '45 Degrees°':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#111118]" aria-hidden="true">
          <path d="M6 18L18 6M18 6H9M18 6V15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Frequencii':
      return (
        <span className="w-7 h-7 rounded-[7px] bg-[#16161D] flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-white" aria-hidden="true">
            <ellipse cx="10" cy="10" rx="5.5" ry="3.2" transform="rotate(-35 10 10)" fill="currentColor" fillOpacity="0.4" />
            <ellipse cx="10" cy="10" rx="5.5" ry="2.2" transform="rotate(-35 10 10)" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      );
    case 'ennLabs':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#111118]" aria-hidden="true">
          {[5, 12, 19].map((cx) =>
            [5, 12, 19].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" />)
          )}
        </svg>
      );
    case 'Acme Corp':
      return (
        <span className="w-7 h-7 rounded-[7px] bg-[#16161D] flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white" aria-hidden="true">
            <path d="M10 2.5L11.8 8.2L17.5 10L11.8 11.8L10 17.5L8.2 11.8L2.5 10L8.2 8.2L10 2.5Z" />
          </svg>
        </span>
      );
    case 'Lightbox':
      return (
        <span className="w-7 h-7 rounded-[7px] bg-[#16161D] flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-white" aria-hidden="true">
            <path d="M10 3L16 6.5V13.5L10 17L4 13.5V6.5L10 3Z" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10 10V17M10 10L16 6.5M10 10L4 6.5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      );
    case 'Codecraft_':
      return (
        <span className="w-7 h-7 rounded-[7px] bg-[#16161D] flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white" aria-hidden="true">
            <rect x="4" y="4" width="5.5" height="5.5" rx="1.2" />
            <rect x="10.5" y="10.5" width="5.5" height="5.5" rx="1.2" />
          </svg>
        </span>
      );
    case 'Convergence':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#111118]" aria-hidden="true">
          <path
            d="M12 3V9M12 15V21M3 12H9M15 12H21M5.6 5.6L9.8 9.8M14.2 14.2L18.4 18.4M18.4 5.6L14.2 9.8M9.8 14.2L5.6 18.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'CoreOS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#111118]" aria-hidden="true">
          <path d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5ZM12 7.2L7.8 9.6V14.4L12 16.8L15.2 14.9L13.5 13.3L12 14.2L9.8 12.9V11.1L12 9.8L13.5 10.7L15.2 9.1L12 7.2Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#111118]" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="14.5" cy="9.5" r="3" fill="#EBEBEB" />
        </svg>
      );
  }
}

const ROW_ONE: PartnerItem[] = [
  { name: '45 Degrees°', mark: <PartnerMark name="45 Degrees°" /> },
  { name: 'Frequencii', mark: <PartnerMark name="Frequencii" /> },
  { name: 'ennLabs', mark: <PartnerMark name="ennLabs" /> },
  { name: 'Acme Corp', mark: <PartnerMark name="Acme Corp" /> },
  { name: 'Lightbox', mark: <PartnerMark name="Lightbox" /> },
  { name: 'Codecraft_', mark: <PartnerMark name="Codecraft_" /> },
];

const ROW_TWO: PartnerItem[] = [
  { name: 'Acme Corp', mark: <PartnerMark name="Acme Corp" /> },
  { name: 'Lightbox', mark: <PartnerMark name="Lightbox" /> },
  { name: 'Codecraft_', mark: <PartnerMark name="Codecraft_" /> },
  { name: 'Convergence', mark: <PartnerMark name="Convergence" /> },
  { name: 'CoreOS', mark: <PartnerMark name="CoreOS" /> },
  { name: 'Eightball', mark: <PartnerMark name="Eightball" /> },
];

function PartnerCard({ partner }: { partner: PartnerItem }) {
  return (
    <div className="bg-[#ECECEC] h-[64px] w-[206px] shrink-0 px-5 flex items-center justify-center gap-3 select-none">
      {partner.mark}
      <span className="text-[15.5px] font-semibold text-[#111118] whitespace-nowrap">
        {partner.name}
      </span>
    </div>
  );
}

export function PartnersSection() {
  return (
    <section id="partners" className="w-full bg-white py-[76px] md:py-[90px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
        <h2 className="text-center text-[22px] md:text-[24px] font-bold uppercase tracking-[0.03em] text-[#FE9000] mb-12">
          OUR TRUSTED PATNERS
        </h2>
      </div>

      <div className="relative max-w-[1440px] mx-auto overflow-hidden marquee-track">
        {/* Soft white edge masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="space-y-8">
          {/* Row 1: Continuous leftward glide */}
          <div className="flex w-max animate-marquee-left">
            <div className="flex items-center gap-6 pr-6">
              {ROW_ONE.map((partner, idx) => (
                <PartnerCard key={`r1a-${partner.name}-${idx}`} partner={partner} />
              ))}
            </div>
            <div className="flex items-center gap-6 pr-6" aria-hidden="true">
              {ROW_ONE.map((partner, idx) => (
                <PartnerCard key={`r1b-${partner.name}-${idx}`} partner={partner} />
              ))}
            </div>
          </div>

          {/* Row 2: Continuous rightward glide */}
          <div className="flex w-max animate-marquee-right">
            <div className="flex items-center gap-6 pr-6">
              {ROW_TWO.map((partner, idx) => (
                <PartnerCard key={`r2a-${partner.name}-${idx}`} partner={partner} />
              ))}
            </div>
            <div className="flex items-center gap-6 pr-6" aria-hidden="true">
              {ROW_TWO.map((partner, idx) => (
                <PartnerCard key={`r2b-${partner.name}-${idx}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

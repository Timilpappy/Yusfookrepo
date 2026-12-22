import React from 'react';

export function ArrowRightLong({ className = 'w-6 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 8H26M26 8L19.5 1.5M26 8L19.5 14.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Service Icons (#1D63DC blue line style) ---------- */

export function ServiceStrategyIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <path d="M6 40H42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="9" y="29" width="5" height="11" stroke="currentColor" strokeWidth="1.8" rx="0.8" />
      <rect x="17" y="24" width="5" height="16" stroke="currentColor" strokeWidth="1.8" rx="0.8" />
      <rect x="25" y="20" width="5" height="20" stroke="currentColor" strokeWidth="1.8" rx="0.8" />
      <rect x="33" y="14" width="5" height="26" stroke="currentColor" strokeWidth="1.8" rx="0.8" />
      <path
        d="M9 21L18 14L25 16L37 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 7H37V12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceCoopIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <path
        d="M11 8H33V24M11 8V38H27"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="15" y="17" width="3" height="5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="20" y="13" width="3" height="9" stroke="currentColor" strokeWidth="1.5" />
      <rect x="25" y="15" width="3" height="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 27H23M15 31H21M15 35H22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="30" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M36.5 34.5L41 39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceRealEstateIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <path
        d="M21 15C16.5 18.5 14 24 14 29.5C14 35.5 18 39 24.5 39C31 39 35 35.5 35 29.5C35 24 32.5 18.5 28 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19.5 11.5L21 15H28L29.5 11.5C30.2 10 29 8.5 27.5 9L24.5 10L21.5 9C20 8.5 18.8 10 19.5 11.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 21V33M27 23.5C27 22.3 25.8 21.5 24.5 21.5C23 21.5 22 22.4 22 23.5C22 24.8 23.3 25.3 24.5 25.7C25.8 26.1 27 26.6 27 28C27 29.3 25.8 30.2 24.5 30.2C23 30.2 22 29.3 22 28.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse cx="14" cy="25" rx="5" ry="2.2" stroke="currentColor" strokeWidth="1.5" fill="white" />
      <path d="M9 25V36C9 37.2 11.2 38.2 14 38.2C16.8 38.2 19 37.2 19 36V25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 29C9 30.2 11.2 31.2 14 31.2C16.8 31.2 19 30.2 19 29" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 32.5C9 33.7 11.2 34.7 14 34.7C16.8 34.7 19 33.7 19 32.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ServiceIncubationIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="1.6" />
      <rect x="19" y="17" width="10" height="14" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M21.5 21H26.5M21.5 24H26.5M21.5 27H25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceAdvisoryIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <circle cx="19" cy="18" r="5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 18C13 13.5 15.5 11 19 11C22.5 11 25 13.5 25 18" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10 38V34C10 29.8 14 27 19 27C24 27 28 29.8 28 34V38H10Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="30" r="6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="33" cy="30" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M33 10V18M30.5 10.5V14.5H35.5V10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceDigitalAjoIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-11 h-11 text-[#1D63DC]" aria-hidden="true">
      <path
        d="M24 9L36 13.5V23.5C36 31.5 30.8 37.8 24 40C17.2 37.8 12 31.5 12 23.5V13.5L24 9Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 24.5L22.5 28L29.5 20.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Why Choose Us Icons (#02032A) ---------- */

export function HandshakeIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 text-[#02032A]" aria-hidden="true">
      <path
        d="M6 15L11.5 10.5L16.5 14L20.5 10.5L28 16.5L30.5 14"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 17L12 24.5C13.2 25.7 15 25.7 16.2 24.5L18.5 22.2M12 18L17.5 23.5C18.7 24.7 20.5 24.7 21.7 23.5L24.5 20.7M17 15L23.5 21.5C24.7 22.7 26.5 22.7 27.7 21.5L31 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchMagnifierIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 text-[#02032A]" aria-hidden="true">
      <circle cx="16" cy="16" r="9.5" stroke="currentColor" strokeWidth="2.6" />
      <path d="M23 23L30 30" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function AnalyticsChartIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 text-[#02032A]" aria-hidden="true">
      <path
        d="M8 22L14 16L19 19L27 11"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 27H29" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function SproutFocusIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 text-[#02032A]" aria-hidden="true">
      <path d="M18 28V16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M18 17C18 12.5 14 9 9 9C9 13.5 12.5 17 18 17Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 15C18 10.5 22 7 27 7C27 11.5 23.5 15 18 15Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M10 28H26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function RocketSolidIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className="w-7 h-7 text-[#02032A]" aria-hidden="true">
      <path d="M16 3C12.2 6.8 10.5 11.7 10.5 16.5V20.5L7 23.2V26.5L11.8 24.5H20.2L25 26.5V23.2L21.5 20.5V16.5C21.5 11.7 19.8 6.8 16 3ZM16 14.5C14.6 14.5 13.5 13.4 13.5 12C13.5 10.6 14.6 9.5 16 9.5C17.4 9.5 18.5 10.6 18.5 12C18.5 13.4 17.4 14.5 16 14.5ZM13.5 26.5L16 29.5L18.5 26.5H13.5Z" />
    </svg>
  );
}

export function TargetBullseyeIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#02032A]" aria-hidden="true">
      <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="6.8" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavClick: (item: string) => void;
  onLogoClick: () => void;
  activeNav: string | null;
}

const NAV_ITEMS = [
  { label: 'ABOUT US', target: 'about' },
  { label: 'WHO WE SERVE', target: 'partners' },
  { label: 'INSIGHTS', target: 'work-process' },
  { label: 'SOLUTION', target: 'services' },
  { label: 'YUSFOOK STRUCTURE', target: 'footer' },
];

export function Navbar({ onNavClick, onLogoClick, activeNav }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-40 border-b border-black/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px] h-[96px] lg:h-[116px] flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onLogoClick();
          }}
          className="shrink-0 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FE9000] rounded"
          aria-label="Yusfook Consulting and Associates Home"
        >
          <img
            src="/assets/images/yusfook-logo.png"
            alt="Yusfook Consulting and Associates Limited"
            className="h-[52px] w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </button>

        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavClick(item.label)}
                className={`text-[14.5px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FE9000] rounded px-1 py-1 ${
                  isActive
                    ? 'text-[#FE9000]'
                    : 'text-[#22222A] hover:text-[#FE9000]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 rounded-lg text-[#020320] hover:bg-neutral-100 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-100 px-6 py-5 shadow-lg">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onNavClick(item.label);
                  setMobileOpen(false);
                }}
                className="text-left py-2.5 text-[15px] font-medium text-[#22222A] hover:text-[#FE9000] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

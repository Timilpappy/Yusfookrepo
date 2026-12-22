import React from 'react';

interface FooterSectionProps {
  onQuickLinkClick: (link: string) => void;
  onLogoClick?: () => void;
}

export function FooterSection({ onQuickLinkClick, onLogoClick }: FooterSectionProps) {
  const quickLinks = ['About Us', 'Our Service', 'Contact Us', 'Case Study', 'Career'];

  return (
    <footer id="footer" className="w-full">
      <div className="w-full bg-[#02032A] border-t-[3px] border-[#FE9000] text-white pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[116px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
            {/* Column 1: Brand */}
            <div className="lg:col-span-4 pr-4">
              <button
                type="button"
                onClick={onLogoClick}
                aria-label="Yusfook Consulting and Associates Home"
                className="inline-flex bg-white p-2.5 mb-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FE9000]"
              >
                <img
                  src="/assets/images/yusfook-logo.png"
                  alt="Yusfook Consulting & Associates Ltd"
                  className="h-[46px] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </button>
              <p className="text-[14.5px] font-semibold leading-[1.6] text-white max-w-[300px]">
                Yusfook Consulting &amp; Associates Ltd Professional, transparent, and
                sustainability-driven advisory, empowering individuals and organizations Towards a
                Sustainable Goal.
              </p>
            </div>

            {/* Column 2: Send Us Email */}
            <div className="lg:col-span-3">
              <h3 className="text-[15px] font-bold text-white pb-2.5 mb-4 border-b border-[#FE9000] w-[195px]">
                Send Us Email
              </h3>
              <a
                href="mailto:yusfook@gmail.com"
                className="block text-[15px] font-bold text-white hover:text-[#FE9000] transition-colors mb-3"
              >
                yusfook@gmail.com
              </a>
              <p className="text-[14.5px] font-normal text-white/95 mb-3">Visit Our Location</p>
              <p className="text-[14px] font-normal leading-[1.55] text-white/90 max-w-[230px]">
                No 46V+4CH,Behind DC Basic scool, Orita-naira Ogbomosho Oyo State Nigeria.
              </p>
            </div>

            {/* Column 3: Contact YUSFOOK */}
            <div className="lg:col-span-3">
              <h3 className="text-[15px] font-bold text-white pb-2.5 mb-4 border-b border-[#FE9000] w-[195px]">
                Contact YUSFOOK
              </h3>
              <p className="text-[14.5px] font-normal text-white/95 mb-3">
                Looking For Consutation
              </p>
              <ul className="space-y-2.5 text-[14.5px] font-normal tabular-nums text-white/95">
                <li>
                  <a href="tel:+2347036258856" className="hover:text-[#FE9000] transition-colors">
                    (+234)703 625 8856
                  </a>
                </li>
                <li>
                  <a href="tel:+2348116726533" className="hover:text-[#FE9000] transition-colors">
                    (+234)811 672 6533
                  </a>
                </li>
                <li>
                  <a href="tel:+2349032472657" className="hover:text-[#FE9000] transition-colors">
                    (+234)903 247 2657
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Opening Hours */}
            <div className="lg:col-span-2">
              <h3 className="text-[15px] font-bold text-white pb-2.5 mb-4 border-b border-[#FE9000] w-[155px]">
                Opening Hours
              </h3>
              <p className="text-[14.5px] font-bold text-white mb-2">Come Visit</p>
              <div className="space-y-2 text-[14px] font-semibold leading-[1.5] text-white/95">
                <p>Monday-Friday:</p>
                <p className="tabular-nums">7:30am-5:30pm</p>
                <p>Saturday:</p>
                <p>Srictly From</p>
                <p className="tabular-nums">11;00am-2:00pm</p>
                <p>Sunday</p>
                <p>Closed</p>
              </div>
            </div>
          </div>

          {/* Bottom links + social icons */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 sm:gap-7 text-[14px] font-semibold text-white">
              <span className="text-white">Quick Link</span>
              {quickLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => onQuickLinkClick(link)}
                  className="hover:text-[#FE9000] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              {/* LinkedIn */}
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() => onQuickLinkClick('LinkedIn')}
                className="w-10 h-10 rounded-full bg-white text-[#02032A] hover:bg-[#FE9000] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="text-[15px] font-extrabold leading-none">in</span>
              </button>

              {/* YouTube */}
              <button
                type="button"
                aria-label="YouTube"
                onClick={() => onQuickLinkClick('YouTube')}
                className="w-10 h-10 rounded-full bg-white text-[#02032A] hover:bg-[#FE9000] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C1.9 8.9 1.9 12 1.9 12s0 3.1.5 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8ZM10 15.1V8.9L15.4 12 10 15.1Z" />
                </svg>
              </button>

              {/* Instagram */}
              <button
                type="button"
                aria-label="Instagram"
                onClick={() => onQuickLinkClick('Instagram')}
                className="w-10 h-10 rounded-full bg-white text-[#02032A] hover:bg-[#FE9000] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="16" height="16" rx="4.5" />
                  <circle cx="12" cy="12" r="3.5" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>

              {/* Facebook */}
              <button
                type="button"
                aria-label="Facebook"
                onClick={() => onQuickLinkClick('Facebook')}
                className="w-10 h-10 rounded-full bg-white text-[#02032A] hover:bg-[#FE9000] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 2.2A9.8 9.8 0 0 0 2.2 12c0 4.9 3.6 9 8.3 9.7v-6.9H8v-2.8h2.5V9.8c0-2.5 1.5-3.8 3.7-3.8 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.5v1.9h2.7l-.4 2.8h-2.3v6.9A9.8 9.8 0 0 0 21.8 12 9.8 9.8 0 0 0 12 2.2Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="w-full bg-[#FDFDFD] py-6 px-6 text-center">
        <p className="text-[14.5px] font-medium text-[#020320]">
          Copyright @2025 YUSFOOK. All rights reserved
        </p>
      </div>
    </footer>
  );
}

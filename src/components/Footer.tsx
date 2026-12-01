import React from 'react';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#082E22] text-white/85 border-t border-[#C9A227]/25">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-white">
              ABR E KARAM INTERNATIONAL TRAVELS
            </h2>
            <p className="text-sm leading-relaxed text-white/75 max-w-md">
              Dedicated to dignified Umrah arrangements from Pakistan to the Two Holy
              Mosques, combining direct Saudi Airways routing out of Islamabad with attentive
              hospitality in Makkah al-Mukarramah and Madinah al-Munawwarah.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC36B]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#DFC36B] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/packages"
                  onClick={(e) => handleLinkClick(e, '/packages')}
                  className="hover:text-[#DFC36B] transition-colors"
                >
                  Umrah Packages
                </a>
              </li>
              <li>
                <a
                  href="/tickets"
                  onClick={(e) => handleLinkClick(e, '/tickets')}
                  className="hover:text-[#DFC36B] transition-colors"
                >
                  Book Tickets
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="hover:text-[#DFC36B] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#DFC36B] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC36B]">
              Islamabad Consultation Desk
            </h3>
            <div className="space-y-2 text-sm text-white/80">
              <p>
                Office No. 10, 2nd Floor, Gulberg Icon 2, Gulberg Greens Block A, Islamabad, 44000,
                Pakistan
              </p>
              <p className="tabular-nums">Telephone & WhatsApp: +92 308 0002945</p>
              <p>Email: reservations@abrekaramtravels.pk</p>
              <p className="text-white/60 pt-1">Monday – Saturday · 10:00 AM – 7:00 PM PKT</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} ABR E KARAM INTERNATIONAL TRAVELS. All rights
            reserved.
          </p>
          <p>Islamabad (ISB) — Jeddah (JED) · Saudi Airways Umrah Operations</p>
        </div>
      </div>
    </footer>
  );
};

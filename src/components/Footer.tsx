import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { COMPANY_INFO, REGIONAL_OFFICES } from '../data/companyInfo';
import { BrandLogo } from './BrandLogo';
import type { AppRoute } from './Navbar';
import { TikTokIcon } from './TikTokIcon';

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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <BrandLogo variant="footer" />
              <div>
                <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-wide text-white leading-tight">
                  {COMPANY_INFO.brandTitle}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#DFC36B]">
                  {COMPANY_INFO.officeName}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75 max-w-md">
              Air Tickets, Umrah Packages, Hotel Booking, Tour Packages, Travel Insurance, and
              guided Ziyarats across Pakistan and Azad Kashmir with authorized Saudi Airlines &
              Etihad Airways dealership.
            </p>

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFC36B]">
                Regional Branches
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                Islamabad (Head Office) ·{' '}
                {REGIONAL_OFFICES.map((office) => office.city).join(' · ')}
              </p>
            </div>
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
              Islamabad Head Office
            </h3>
            <div className="space-y-2 text-sm text-white/80">
              <p>{COMPANY_INFO.headOfficeAddress}</p>
              <p className="tabular-nums">
                Contact: {COMPANY_INFO.phones[0]} · {COMPANY_INFO.phones[1]}
              </p>
              <div className="space-y-1">
                <a
                  href={`mailto:${COMPANY_INFO.emails[0]}`}
                  className="block hover:text-[#DFC36B] transition-colors"
                >
                  {COMPANY_INFO.emails[0]}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.emails[1]}`}
                  className="block hover:text-[#DFC36B] transition-colors"
                >
                  {COMPANY_INFO.emails[1]}
                </a>
              </div>
              <p className="text-white/60 pt-1">{COMPANY_INFO.officeHours}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on Instagram"
                  className="inline-flex items-center gap-2 text-[#DFC36B] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.instagramHandle}</span>
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on Facebook"
                  className="inline-flex items-center gap-2 text-[#DFC36B] hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.facebookHandle}</span>
                </a>
                <a
                  href={COMPANY_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on TikTok"
                  className="inline-flex items-center gap-2 text-[#DFC36B] hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-4 h-4 shrink-0" />
                  <span>{COMPANY_INFO.tiktokHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.brandTitle}. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <p>Islamabad · Lahore · Punjab · Azad Kashmir — Authorized Air & Umrah Desk</p>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              |
            </span>
            <p>
              Powered by{' '}
              <a
                href="https://magnatecreative.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC36B] hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                magnatecreative.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

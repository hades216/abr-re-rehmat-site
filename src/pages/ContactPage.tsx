import React, { useEffect } from 'react';
import { Building2, Clock, Facebook, Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { IslamicAccent } from '../components/IslamicAccent';
import { InquiryForm } from '../components/InquiryForm';
import { Reveal } from '../components/Reveal';
import { TikTokIcon } from '../components/TikTokIcon';
import { COMPANY_INFO, REGIONAL_OFFICES, type ServiceCategoryId } from '../data/companyInfo';
import type { OccupancyType, UmrahPackage } from '../data/umrahPackages';

interface ContactPageProps {
  prefillPackageId: UmrahPackage['id'];
  prefillOccupancy: OccupancyType;
  prefillTravelersCount: number;
  prefillService?: ServiceCategoryId;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefillPackageId,
  prefillOccupancy,
  prefillTravelersCount,
  prefillService = 'umrah-packages',
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F9F7F2] min-h-screen">
      {/* Page Header */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#0B3D2E] text-white border-b border-[#C9A227]/25 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src="/src/assets/images/madinah_nabawi_courtyard_1796154862575.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06241B]/95 via-[#0B3D2E]/88 to-[#06241B]/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <IslamicAccent tone="gold" className="mb-5" />
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white leading-[1.1] text-balance">
              Contact {COMPANY_INFO.officeName}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              Speak directly with our Islamabad Head Office or regional branch advisors for Air
              Tickets, Umrah Packages, Hotel Booking, Tour Packages, Travel Insurance, and Ziyarats.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Direct Contact Details */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#1C2220]">
                  {COMPANY_INFO.officeName}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]/75">
                  {COMPANY_INFO.brandTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#1C2220]/75">
                  In-person consultations at Gulberg Greens, Islamabad and dedicated regional branch
                  support across Punjab and Azad Kashmir.
                </p>
              </div>

              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm divide-y divide-[#0B3D2E]/10">
                <div className="p-6 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Head Office Address
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85 leading-relaxed">
                      {COMPANY_INFO.headOfficeAddress}
                    </p>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Telephone & WhatsApp
                    </h3>
                    <div className="mt-1 text-sm text-[#1C2220]/85 tabular-nums space-y-1">
                      <a href="tel:+923080002945" className="block hover:text-[#0B3D2E]">
                        Primary Desk: {COMPANY_INFO.phones[0]}
                      </a>
                      <a href="tel:+923097862945" className="block hover:text-[#0B3D2E]">
                        Reservations & Aviation: {COMPANY_INFO.phones[1]}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Official Emails
                    </h3>
                    <div className="mt-1 text-sm text-[#1C2220]/85 break-words space-y-1">
                      <a
                        href={`mailto:${COMPANY_INFO.emails[0]}`}
                        className="block hover:text-[#0B3D2E]"
                      >
                        {COMPANY_INFO.emails[0]}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails[1]}`}
                        className="block hover:text-[#0B3D2E]"
                      >
                        {COMPANY_INFO.emails[1]}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Consultation Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85">{COMPANY_INFO.officeHours}</p>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Share2 className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Social Media
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                      <a
                        href={COMPANY_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#0B3D2E] hover:text-[#C9A227] transition-colors"
                      >
                        <Instagram className="w-4 h-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                        <span>Instagram ({COMPANY_INFO.instagramHandle})</span>
                      </a>
                      <a
                        href={COMPANY_INFO.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#0B3D2E] hover:text-[#C9A227] transition-colors"
                      >
                        <Facebook className="w-4 h-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                        <span>Facebook ({COMPANY_INFO.facebookHandle})</span>
                      </a>
                      <a
                        href={COMPANY_INFO.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#0B3D2E] hover:text-[#C9A227] transition-colors"
                      >
                        <TikTokIcon className="w-4 h-4 text-[#C9A227] shrink-0" />
                        <span>TikTok ({COMPANY_INFO.tiktokHandle})</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interactive Service Consultation Form */}
            <Reveal delayMs={100} className="lg:col-span-7">
              <InquiryForm
                initialServiceType={prefillService}
                initialPackageId={prefillPackageId}
                initialOccupancy={prefillOccupancy}
                initialTravelersCount={prefillTravelersCount}
              />
            </Reveal>
          </div>

          {/* Regional Offices Grid */}
          <Reveal className="bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-9">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0B3D2E]/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Branch Network
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#1C2220]">
                  Regional Offices Across Punjab & Azad Kashmir
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#0B3D2E] font-medium">
                <Building2 className="w-4 h-4 text-[#C9A227]" aria-hidden="true" />
                <span>Central Helpline: {COMPANY_INFO.phones[0]}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {REGIONAL_OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="p-5 bg-[#F9F7F2] border border-[#0B3D2E]/12 rounded-sm space-y-1.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                    {office.region}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C2220]">
                    {office.city}
                  </h3>
                  <p className="text-xs text-[#1C2220]/70">{office.role}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

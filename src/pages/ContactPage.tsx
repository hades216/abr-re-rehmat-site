import React, { useEffect } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { IslamicAccent } from '../components/IslamicAccent';
import { InquiryForm } from '../components/InquiryForm';
import { Reveal } from '../components/Reveal';
import type { OccupancyType, UmrahPackage } from '../data/umrahPackages';

interface ContactPageProps {
  prefillPackageId: UmrahPackage['id'];
  prefillOccupancy: OccupancyType;
  prefillTravelersCount: number;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefillPackageId,
  prefillOccupancy,
  prefillTravelersCount,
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
              Contact Our Islamabad Desk
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              Speak with an Umrah advisor for current Saudi Airways seat schedules from Islamabad
              to Jeddah, hotel confirmation options, and family group arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Direct Contact Details */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#1C2220]">
                  ABR E KARAM INTERNATIONAL TRAVELS
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1C2220]/75">
                  In-person consultations in Islamabad and telephone assistance across Pakistan
                  for families and individual pilgrims.
                </p>
              </div>

              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm divide-y divide-[#0B3D2E]/10">
                <div className="p-6 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Islamabad Office
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85 leading-relaxed">
                      Blue Area, Jinnah Avenue, Sector G-6/3, Islamabad, Pakistan
                    </p>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Telephone & WhatsApp
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85 tabular-nums">
                      Office: +92 51 280 4120
                    </p>
                    <p className="mt-0.5 text-sm text-[#1C2220]/85 tabular-nums">
                      WhatsApp: +92 300 518 4120
                    </p>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Reservations Email
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85">
                      reservations@abrekaramtravels.pk
                    </p>
                  </div>
                </div>

                <div className="p-6 flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Consultation Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#1C2220]/85">
                      Monday – Saturday · 10:00 AM – 7:00 PM PKT
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interactive Inquiry Form */}
            <Reveal delayMs={100} className="lg:col-span-7">
              <InquiryForm
                initialPackageId={prefillPackageId}
                initialOccupancy={prefillOccupancy}
                initialTravelersCount={prefillTravelersCount}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

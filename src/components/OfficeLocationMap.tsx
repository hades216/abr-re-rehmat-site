import React, { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Building2, Clock, ExternalLink, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, REGIONAL_OFFICES } from '../data/companyInfo';
import { GoldLineReveal, Reveal } from './Reveal';
import { TikTokIcon } from './TikTokIcon';

const IslamabadOfficeMapCanvas: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <Map
      mapId="DEMO_MAP_ID"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      defaultCenter={COMPANY_INFO.coords}
      defaultZoom={16}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.coords}
        title={`${COMPANY_INFO.officeName} — Gulberg Greens, Islamabad`}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#0B3D2E"
          borderColor="#C9A227"
          glyphColor="#DFC36B"
          scale={1.2}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={290}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1C2220] space-y-1">
            <p className="font-semibold text-xs uppercase tracking-wider text-[#0B3D2E]">
              {COMPANY_INFO.officeName}
            </p>
            <p className="text-xs leading-snug text-[#1C2220]/80">
              {COMPANY_INFO.headOfficeAddress}
            </p>
            <p className="text-[11px] text-[#1C2220]/70 tabular-nums">
              {COMPANY_INFO.phones[0]} · {COMPANY_INFO.phones[1]}
            </p>
          </div>
        </InfoWindow>
      )}
    </Map>
  );
};

export const OfficeLocationMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <section
      aria-labelledby="office-map-heading"
      className="py-16 sm:py-20 bg-[#F9F7F2] border-t border-[#0B3D2E]/12"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Islamabad Head Office Details */}
          <Reveal className="lg:col-span-5 bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                Visit Our Head Office
              </p>
              <h2
                id="office-map-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220] leading-[1.15]"
              >
                {COMPANY_INFO.officeName}
              </h2>
              <GoldLineReveal className="mt-4 max-w-[180px]" />

              <p className="mt-4 text-sm leading-relaxed text-[#1C2220]/75">
                Visit our Gulberg Greens head office for air tickets, Umrah packages, hotel
                bookings, tour packages, travel insurance, and Ziyarat consultation.
              </p>

              <dl className="mt-6 pt-6 border-t border-[#0B3D2E]/10 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#C9A227] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Office Address
                    </dt>
                    <dd className="mt-0.5 text-[#1C2220]/85 leading-relaxed">
                      {COMPANY_INFO.headOfficeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#C9A227] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Contact Numbers
                    </dt>
                    <dd className="mt-0.5 text-[#1C2220]/85 tabular-nums space-y-0.5">
                      <a
                        href="tel:+923080002945"
                        className="block hover:text-[#0B3D2E] transition-colors"
                      >
                        {COMPANY_INFO.phones[0]}
                      </a>
                      <a
                        href="tel:+923097862945"
                        className="block hover:text-[#0B3D2E] transition-colors"
                      >
                        {COMPANY_INFO.phones[1]}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#C9A227] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Email Desks
                    </dt>
                    <dd className="mt-0.5 text-[#1C2220]/85 break-words space-y-0.5">
                      <a
                        href={`mailto:${COMPANY_INFO.emails[0]}`}
                        className="block hover:text-[#0B3D2E] transition-colors"
                      >
                        {COMPANY_INFO.emails[0]}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails[1]}`}
                        className="block hover:text-[#0B3D2E] transition-colors"
                      >
                        {COMPANY_INFO.emails[1]}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#C9A227] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0B3D2E]">
                      Office Hours
                    </dt>
                    <dd className="mt-0.5 text-[#1C2220]/85">{COMPANY_INFO.officeHours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-7 pt-5 border-t border-[#0B3D2E]/10 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <div className="flex flex-wrap items-center gap-2.5 w-full">
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on Instagram"
                  title={`Instagram: ${COMPANY_INFO.instagramHandle}`}
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0B3D2E] border border-[#0B3D2E]/25 hover:border-[#C9A227] hover:bg-[#F9F7F2] rounded-sm transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on Facebook"
                  title={`Facebook: ${COMPANY_INFO.facebookHandle}`}
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0B3D2E] border border-[#0B3D2E]/25 hover:border-[#C9A227] hover:bg-[#F9F7F2] rounded-sm transition-colors whitespace-nowrap"
                >
                  <Facebook className="w-4 h-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
                <a
                  href={COMPANY_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Abr E Karam Aviation on TikTok"
                  title={`TikTok: ${COMPANY_INFO.tiktokHandle}`}
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0B3D2E] border border-[#0B3D2E]/25 hover:border-[#C9A227] hover:bg-[#F9F7F2] rounded-sm transition-colors whitespace-nowrap"
                >
                  <TikTokIcon className="w-4 h-4 text-[#C9A227] shrink-0" />
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Live Interactive Google Map */}
          <Reveal
            delayMs={100}
            className="lg:col-span-7 bg-white border border-[#0B3D2E]/15 rounded-sm overflow-hidden shadow-[0_14px_38px_rgba(11,61,46,0.06)]"
          >
            <div
              data-testid="office-google-map-container"
              className="w-full h-[380px] sm:h-[460px] lg:h-full lg:min-h-[460px]"
            >
              {apiKey ? (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['marker']}
                  language="en"
                  region="PK"
                >
                  <IslamabadOfficeMapCanvas />
                </APIProvider>
              ) : (
                <div className="w-full h-full bg-[#F5F1E8] flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-8 h-8 text-[#0B3D2E] mb-3" aria-hidden="true" />
                  <p className="font-display text-2xl font-semibold text-[#1C2220]">
                    Office No. 10, 2nd Floor, Gulberg Icon 2
                  </p>
                  <p className="mt-1 text-sm text-[#1C2220]/70">
                    Gulberg Greens Block A Gulberg Greens, Islamabad
                  </p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0B3D2E] rounded-sm"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Regional Branch Offices Network Strip */}
        <Reveal className="bg-white border border-[#0B3D2E]/12 rounded-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#0B3D2E]/10">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#C9A227] shrink-0" aria-hidden="true" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B3D2E]">
                Our Regional Offices Across Pakistan & Azad Kashmir
              </h3>
            </div>
            <p className="text-xs text-[#1C2220]/65">
              Head Office Islamabad + {REGIONAL_OFFICES.length} Authorized Regional Desks
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {REGIONAL_OFFICES.map((office) => (
              <div
                key={office.city}
                className="p-3 bg-[#F9F7F2] border border-[#0B3D2E]/10 rounded-sm"
              >
                <p className="font-display text-lg font-semibold text-[#1C2220] leading-tight">
                  {office.city}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#C9A227] font-semibold">
                  {office.region}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

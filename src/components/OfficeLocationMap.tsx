import React, { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { GoldLineReveal, Reveal } from './Reveal';

// Office No. 10, 2nd Floor, Gulberg Icon 2, Gulberg Greens Block A, Islamabad, 44000, Pakistan
const ISLAMABAD_OFFICE_COORDS = {
  lat: 33.6165534,
  lng: 73.1669331,
};

const GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Abr+E+Karam+Aviation+Travel+and+Tours/@33.6165534,73.1669331,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfeb900eab5c25:0x3d92aea4e07843ce!8m2!3d33.6165534!4d73.1669331';

const IslamabadOfficeMapCanvas: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <Map
      mapId="DEMO_MAP_ID"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      defaultCenter={ISLAMABAD_OFFICE_COORDS}
      defaultZoom={16}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={ISLAMABAD_OFFICE_COORDS}
        title="ABR E KARAM INTERNATIONAL TRAVELS — Gulberg Greens, Islamabad"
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
          maxWidth={280}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1C2220] space-y-1">
            <p className="font-semibold text-xs uppercase tracking-wider text-[#0B3D2E]">
              Abr E Karam Aviation Travel and Tours
            </p>
            <p className="text-xs leading-snug text-[#1C2220]/80">
              Office No. 10, 2nd Floor, Gulberg Icon 2, Gulberg Greens Block A, Islamabad, 44000
            </p>
            <p className="text-[11px] text-[#1C2220]/65 tabular-nums">
              +92 308 0002945 · Mon – Sat · 10:00 AM – 7:00 PM PKT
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
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Islamabad Office Details */}
          <Reveal className="lg:col-span-5 bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                Visit Our Office
              </p>
              <h2
                id="office-map-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220] leading-[1.15]"
              >
                Islamabad Head Office Location
              </h2>
              <GoldLineReveal className="mt-4 max-w-[180px]" />

              <p className="mt-4 text-sm leading-relaxed text-[#1C2220]/75">
                Meet our Umrah & international ticketing advisors in person for passport
                submission, visa consultation, and Saudi Airways or Etihad seat issuance.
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
                      Office No. 10, 2nd Floor, Gulberg Icon 2, Gulberg Greens Block A,
                      Islamabad, 44000, Pakistan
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
                    <dd className="mt-0.5 text-[#1C2220]/85">
                      Monday – Saturday · 10:00 AM – 7:00 PM PKT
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
                      Direct Desk
                    </dt>
                    <dd className="mt-0.5 text-[#1C2220]/85 tabular-nums">
                      +92 308 0002945
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-7 pt-5 border-t border-[#0B3D2E]/10">
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Live Interactive Google Map */}
          <Reveal
            delayMs={100}
            className="lg:col-span-7 bg-white border border-[#0B3D2E]/15 rounded-sm overflow-hidden shadow-[0_14px_38px_rgba(11,61,46,0.06)]"
          >
            <div
              data-testid="office-google-map-container"
              className="w-full h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px]"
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
                    Gulberg Greens Block A, Islamabad, 44000, Pakistan
                  </p>
                  <a
                    href={GOOGLE_MAPS_PLACE_URL}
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
      </div>
    </section>
  );
};

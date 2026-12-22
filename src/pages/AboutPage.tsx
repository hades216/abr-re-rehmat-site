import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import type { AppRoute } from '../components/Navbar';
import { IslamicAccent } from '../components/IslamicAccent';
import { GoldLineReveal, Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

const COMMITMENTS = [
  {
    index: '01.',
    title: 'Clear & Written Itineraries',
    description:
      'Every family receives confirmed flight numbers, exact Makkah and Madinah hotel names, room sharing category, and ground transfer arrangements in writing prior to payment.',
  },
  {
    index: '02.',
    title: 'Direct Saudi Airways Coordination',
    description:
      'Operating from Islamabad International Airport to King Abdulaziz International Airport in Jeddah with Saudi Airways reduces travel fatigue for elders and young children alike.',
  },
  {
    index: '03.',
    title: 'Practical Proximity to the Haramain',
    description:
      'We prioritize walking-distance hospitality near Masjid al-Haram and the Central Markaziyah in Madinah so daily prayers remain accessible without exhausting commutes.',
  },
  {
    index: '04.',
    title: 'Dedicated Bilingual Ground Team',
    description:
      'Our coordinators in Pakistan and Saudi Arabia remain reachable by phone and WhatsApp throughout your 15-day or 21-day stay for airport arrivals, Ziyarat scheduling, and family assistance.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F9F7F2] min-h-screen">
      {/* Page Header */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#0B3D2E] text-white border-b border-[#C9A227]/25 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src="/src/assets/images/islamic_geometric_craft_1796154863236.jpg"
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
              About Abr E Karam Aviation Travel and Tours
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              A specialist Pakistani Umrah travel house in Islamabad built on quiet reliability,
              straightforward documentation, and deep respect for the sacred journey.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Split */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#0B3D2E]/12 bg-[#0B3D2E]">
                <img
                  src="/src/assets/images/islamic_geometric_craft_1796154863236.jpg"
                  alt="Carved Islamic geometric stonework and brass lantern detail"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                Our Purpose
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1C2220] leading-[1.15] text-balance">
                Serving Pilgrims with Preparation and Integrity
              </h2>
              <GoldLineReveal className="max-w-xs" />
              <p className="text-base leading-relaxed text-[#1C2220]/80">
                Preparing for Umrah requires more than booking an airline seat. Families need
                clear visa timelines, dependable flights from Islamabad to Jeddah, comfortable
                rooms for elders, and calm guidance once they arrive in the Hijaz.
              </p>
              <p className="text-base leading-relaxed text-[#1C2220]/80">
                Operating from our head office at Gulberg Icon 2, Gulberg Greens, Islamabad—and
                supported by branches in Lahore, Kot Momin, Lalamusa, Jalalpur Jattan, Dina Jhelum,
                Chakswari AJK, Dadyal AJK, and Mirpur AJK—Abr E Karam Aviation Travel and Tours
                handles Air Tickets, Umrah Packages, Hotel Bookings, Tour Packages, Travel
                Insurance, and guided Ziyarats under one accountable roof.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/packages')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Umrah Packages</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] border border-[#0B3D2E]/25 hover:bg-[#F2ECE0] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Speak With Our Office
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating Commitments */}
      <section className="py-20 sm:py-24 bg-white border-t border-[#0B3D2E]/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
              How We Operate
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220]">
              Four Commitments to Every Pilgrim
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {COMMITMENTS.map((item, idx) => (
              <Reveal
                key={item.index}
                delayMs={idx * 80}
                className="pt-6 border-t border-[#0B3D2E]/15"
              >
                <span className="font-display text-2xl text-[#C9A227] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C2220]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#1C2220]/75">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

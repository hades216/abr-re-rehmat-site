import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Facebook, Instagram } from 'lucide-react';
import { AirlineDealershipSection } from '../components/AirlineDealershipSection';
import { BrandLogo } from '../components/BrandLogo';
import { FlightTicketingDesk } from '../components/FlightTicketingDesk';
import { InquiryForm } from '../components/InquiryForm';
import type { AppRoute } from '../components/Navbar';
import { IslamicAccent } from '../components/IslamicAccent';
import { GoldLineReveal, Reveal } from '../components/Reveal';
import { PackageCard } from '../components/PackageCard';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { TikTokIcon } from '../components/TikTokIcon';
import { COMPANY_INFO, type ServiceCategoryId } from '../data/companyInfo';
import { UMRAH_PACKAGES, type OccupancyType, type UmrahPackage } from '../data/umrahPackages';
import type { TicketSearchCriteria } from '../utils/ticketingLogic';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onInspectPackage: (packageId: UmrahPackage['id']) => void;
  onReservePackage: (packageId: UmrahPackage['id'], occupancy: OccupancyType) => void;
  onSearchTickets: (criteria: TicketSearchCriteria, selectedFlightId?: string) => void;
}

const HERO_BACKDROPS = [
  {
    src: '/src/assets/images/hero_masjid_haram_1796154862563.jpg',
    alt: 'Masjid al-Haram and the Holy Kaaba illuminated at twilight',
    label: 'Makkah al-Mukarramah',
  },
  {
    src: '/src/assets/images/madinah_nabawi_courtyard_1796154862575.jpg',
    alt: 'Al-Masjid an-Nabawi Green Dome and canopies in Madinah at golden hour',
    label: 'Madinah al-Munawwarah',
  },
  {
    src: '/src/assets/images/makkah_sanctuary_view_1796154862509.jpg',
    alt: 'Makkah al-Mukarramah sanctuary marble colonnades at dawn',
    label: 'Haram Colonnades',
  },
  {
    src: '/src/assets/images/saudi_airways_journey_1796154862969.jpg',
    alt: 'Sunrise above the clouds on international flight from Islamabad to Jeddah',
    label: 'Islamabad — Jeddah',
  },
];

const PILLARS = [
  {
    index: '01.',
    title: 'Direct Saudi Airways Sector',
    detail:
      'Scheduled Islamabad (ISB) to Jeddah (JED) flights operated by Saudi Airways, ensuring streamlined baggage handling and reliable arrival timing for Ihram.',
  },
  {
    index: '02.',
    title: 'Sanctuary-Adjacent Accommodation',
    detail:
      'Carefully vetted hotels within comfortable walking distance of Masjid al-Haram in Makkah and the Central Markaziyah in Madinah.',
  },
  {
    index: '03.',
    title: 'Umrah e-Visa & Documentation',
    detail:
      'End-to-end processing of Saudi Umrah visas, biometric guidance, and Nusuk permit support prior to departure from Islamabad.',
  },
  {
    index: '04.',
    title: 'Guided Ziyarat & Ground Care',
    detail:
      'Organized historical Ziyarat excursions in Makkah and Madinah accompanied by Urdu and English coordinators available throughout your stay.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectPackage,
  onReservePackage,
  onSearchTickets,
}) => {
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const flightImgRef = useRef<HTMLDivElement | null>(null);
  const ticketingSectionRef = useRef<HTMLElement | null>(null);
  const bookingSectionRef = useRef<HTMLElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const [bookingServiceType, setBookingServiceType] =
    useState<ServiceCategoryId>('umrah-packages');
  const [bookingPackageId, setBookingPackageId] =
    useState<UmrahPackage['id']>('umrah-21-days');
  const [bookingOccupancy, setBookingOccupancy] = useState<OccupancyType>('quad');

  const handleHomeReservePackage = (
    packageId: UmrahPackage['id'],
    occupancy: OccupancyType
  ) => {
    setBookingServiceType('umrah-packages');
    setBookingPackageId(packageId);
    setBookingOccupancy(occupancy);
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (serviceId: ServiceCategoryId) => {
    if (serviceId === 'air-ticket') {
      ticketingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    setBookingServiceType(serviceId);
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const updateParallax = () => {
      const scrollY = window.scrollY;
      if (heroBgRef.current) {
        const offset = Math.min(scrollY * 0.24, 180);
        heroBgRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      if (flightImgRef.current) {
        const rect = flightImgRef.current.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const delta = (rect.top + rect.height / 2 - viewportCenter) * 0.06;
        const clamped = Math.max(-24, Math.min(24, delta));
        flightImgRef.current.style.transform = `translate3d(0, ${clamped}px, 0)`;
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div>
      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#06241B]">
        {/* Multi-Image Parallax + Slow Zoom Background */}
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform"
        >
          {HERO_BACKDROPS.map((slide, index) => {
            const isVisible = index === activeSlide;
            const hasFailed = Boolean(failedSlides[index]);
            return (
              <div
                key={slide.src}
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                className={`absolute inset-0 transition-opacity duration-[1600ms] ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {!hasFailed ? (
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [index]: true }))
                    }
                    className={`w-full h-full object-cover ${
                      isVisible ? 'animate-hero-zoom' : ''
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#06241B] via-[#0B3D2E] to-[#082E22]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#06241B]/78 via-[#06241B]/58 to-[#06241B]/88"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 py-32 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center mb-6"
          >
            <BrandLogo variant="crest" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.25rem,4.6vw,4.15rem)] leading-[1.12] font-semibold tracking-tight text-white text-balance"
          >
            Greetings from{' '}
            <span className="sm:block sm:whitespace-nowrap">ABR E KARAM AVIATION</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-white/90 font-normal"
          >
            Thoughtfully arranged Umrah pilgrimages from Islamabad to Jeddah aboard Saudi
            Airways, uniting serene accommodation near the Two Holy Mosques with attentive care
            for every traveler.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] bg-[#C9A227] hover:bg-[#DFC36B] rounded-sm transition-[background-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>View Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white border border-white/45 hover:border-[#DFC36B] hover:text-[#DFC36B] hover:bg-white/5 rounded-sm transition-[border-color,color,background-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
            >
              Contact Us
            </button>
          </motion.div>

          {/* Subtle Social Links Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#DFC36B]/55"
            />
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Abr E Karam Aviation on Instagram"
                title={`Instagram: ${COMPANY_INFO.instagramHandle}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFC36B]/45 bg-[#06241B]/55 backdrop-blur-sm text-[#DFC36B] hover:bg-[#DFC36B] hover:text-[#0B3D2E] hover:border-[#DFC36B] hover:-translate-y-0.5 transition-[background-color,color,border-color,transform] duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Instagram className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Abr E Karam Aviation on Facebook"
                title={`Facebook: ${COMPANY_INFO.facebookHandle}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFC36B]/45 bg-[#06241B]/55 backdrop-blur-sm text-[#DFC36B] hover:bg-[#DFC36B] hover:text-[#0B3D2E] hover:border-[#DFC36B] hover:-translate-y-0.5 transition-[background-color,color,border-color,transform] duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Facebook className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Abr E Karam Aviation on TikTok"
                title={`TikTok: ${COMPANY_INFO.tiktokHandle}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFC36B]/45 bg-[#06241B]/55 backdrop-blur-sm text-[#DFC36B] hover:bg-[#DFC36B] hover:text-[#0B3D2E] hover:border-[#DFC36B] hover:-translate-y-0.5 transition-[background-color,color,border-color,transform] duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <TikTokIcon className="w-[18px] h-[18px]" />
              </a>
            </div>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#DFC36B]/55"
            />
          </motion.div>
        </div>

        {/* Subtle Sanctuary Backdrop Switcher */}
        <div
          role="group"
          aria-label="Hero sanctuary scenes"
          className="absolute bottom-7 inset-x-0 z-10 flex items-center justify-center gap-3 px-6"
        >
          {HERO_BACKDROPS.map((slide, index) => {
            const active = index === activeSlide;
            return (
              <button
                key={slide.label}
                type="button"
                aria-label={`View ${slide.label}`}
                aria-pressed={active}
                onClick={() => setActiveSlide(index)}
                className="group py-2 px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227]"
              >
                <span
                  className={`block h-0.5 transition-[width,background-color] duration-500 ${
                    active
                      ? 'w-10 bg-[#DFC36B]'
                      : 'w-5 bg-white/35 group-hover:bg-white/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Signature Umrah Packages */}
      <section className="py-20 sm:py-28 bg-[#F9F7F2] islamic-lattice-light">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
              Curated Departures
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#1C2220] leading-[1.15] text-balance">
              Signature Umrah Packages from Islamabad
            </h2>
            <GoldLineReveal className="mt-5 max-w-xs" />
            <p className="mt-5 text-base leading-relaxed text-[#1C2220]/75">
              Each journey departs directly from Islamabad International Airport to Jeddah on
              Saudi Airways, structured around calm schedules and dedicated ground stewardship.
            </p>
          </Reveal>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {UMRAH_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delayMs={idx * 120}>
                <PackageCard
                  pkg={pkg}
                  onInspectPackage={onInspectPackage}
                  onRequestReservation={(pkgId, occ) => {
                    onReservePackage(pkgId, occ);
                    handleHomeReservePackage(pkgId, occ);
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2A. Authorized Airlines Dealership Headline & Showcase */}
      <AirlineDealershipSection onSelectCarrierRoute={onSearchTickets} />

      {/* 2B. Air Ticketing Desk on Homepage */}
      <section
        id="home-air-ticketing"
        ref={ticketingSectionRef}
        className="py-20 sm:py-24 bg-[#F9F7F2] islamic-lattice-light scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
              Air Ticketing
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#1C2220] leading-[1.15] text-balance">
              Book Flights from Pakistan Worldwide
            </h2>
            <GoldLineReveal className="mt-5 max-w-xs" />
            <p className="mt-5 text-base leading-relaxed text-[#1C2220]/75">
              Select One-Way, Return, or Multi-City routes for Adults, Children, and Infants
              across Saudi Airways, Etihad Airways, PIA, Emirates, and Qatar Airways and
              contact our desk for live fare quotations.
            </p>
          </Reveal>

          <Reveal delayMs={100}>
            <FlightTicketingDesk onSearchAndBook={onSearchTickets} />
          </Reveal>
        </div>
      </section>

      {/* 2C. Six Travel & Pilgrimage Services */}
      <ServicesShowcase onSelectService={handleSelectService} />

      {/* 3. Aviation & Pilgrimage Standards */}
      <section className="py-20 sm:py-28 bg-[#0B3D2E] text-white islamic-lattice-dark overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC36B]">
                  Journey Discipline
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.15] text-balance">
                  Islamabad to Jeddah with Clarity and Care
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80">
                  From passport submission in Islamabad to Tawaf al-Wada and your return flight,
                  every logistical step is documented beforehand so families can focus fully on
                  worship.
                </p>
              </Reveal>

              <Reveal delayMs={120} className="mt-8 lg:mt-10 overflow-hidden rounded-sm border border-[#C9A227]/25">
                <div ref={flightImgRef} className="aspect-[16/9] w-full will-change-transform">
                  <img
                    src="/src/assets/images/saudi_airways_journey_1796154862969.jpg"
                    alt="View above clouds at golden sunrise on international flight to Jeddah"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {PILLARS.map((pillar, index) => (
                  <Reveal
                    key={pillar.index}
                    delayMs={index * 90}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <span className="sm:col-span-2 font-display text-2xl text-[#DFC36B] tabular-nums">
                      {pillar.index}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">
                        {pillar.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Direct Umrah Booking Form on Homepage */}
      <section
        id="home-booking-form"
        ref={bookingSectionRef}
        className="py-20 sm:py-28 bg-white scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-7">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F1E8]">
                  <img
                    src="/src/assets/images/makkah_sanctuary_view_1796154862509.jpg"
                    alt="Masjid al-Haram marble courtyard colonnades in Makkah"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#F5F1E8] mt-5">
                  <img
                    src="/src/assets/images/madinah_nabawi_courtyard_1796154862575.jpg"
                    alt="Al-Masjid an-Nabawi Green Dome and canopies in Madinah"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <IslamicAccent tone="emerald" className="mb-5" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                  Direct Pilgrimage Booking
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220] leading-[1.15] text-balance">
                  Plan Your Family’s Umrah with Confidence
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1C2220]/75">
                  Submit your booking query directly below to select between our 21-Days and
                  15-Days Saudi Airways departures, confirm hotel proximity for elderly parents,
                  and contact our desk for current pricing and availability.
                </p>

                <div className="mt-6 pt-6 border-t border-[#0B3D2E]/10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] border border-[#0B3D2E]/25 hover:border-[#0B3D2E] hover:bg-[#F5F1E8] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    About Our Agency
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] hover:text-[#C9A227] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Islamabad Contact Desk</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7">
              <InquiryForm
                initialServiceType={bookingServiceType}
                initialPackageId={bookingPackageId}
                initialOccupancy={bookingOccupancy}
                initialTravelersCount={2}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

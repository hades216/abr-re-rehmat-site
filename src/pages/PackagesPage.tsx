import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, FileCheck2, Plane } from 'lucide-react';
import { IslamicAccent } from '../components/IslamicAccent';
import { GoldLineReveal, Reveal } from '../components/Reveal';
import {
  OCCUPANCY_LABELS,
  UMRAH_PACKAGES,
  type OccupancyType,
  type UmrahPackage,
} from '../data/umrahPackages';
import { calculatePackageEstimate, formatPkr } from '../utils/inquiryLogic';

interface PackagesPageProps {
  selectedPackageId: UmrahPackage['id'];
  onSelectPackage: (id: UmrahPackage['id']) => void;
  onReservePackage: (packageId: UmrahPackage['id'], occupancy: OccupancyType, travelersCount: number) => void;
}

const VISA_DOCUMENTS = [
  'Original machine-readable Pakistani passport valid for at least 8 months beyond return date',
  'Clear copy of valid CNIC (or NICOP / B-Form for accompanying children)',
  'Two recent passport-size photographs with a plain white background',
  'Saudi Umrah biometric registration via official Saudi Visa Bio guidelines',
];

export const PackagesPage: React.FC<PackagesPageProps> = ({
  selectedPackageId,
  onSelectPackage,
  onReservePackage,
}) => {
  const [occupancy, setOccupancy] = useState<OccupancyType>('quad');
  const [travelersCount, setTravelersCount] = useState<number>(2);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activePackage =
    UMRAH_PACKAGES.find((item) => item.id === selectedPackageId) ?? UMRAH_PACKAGES[0];

  const estimate = calculatePackageEstimate(activePackage.id, occupancy, travelersCount);

  return (
    <div className="bg-[#F9F7F2] min-h-screen">
      {/* Page Banner */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#0B3D2E] text-white border-b border-[#C9A227]/25 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src="/src/assets/images/makkah_sanctuary_view_1796154862509.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06241B]/95 via-[#0B3D2E]/88 to-[#06241B]/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <IslamicAccent tone="gold" className="mb-5" />
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white leading-[1.1] text-balance">
              Umrah Packages from Islamabad
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85">
              Compare our 21-Days and 15-Days Saudi Airways departures from Islamabad (ISB) to
              Jeddah (JED), inspect day-by-day schedules, and calculate your family’s fare by
              room sharing tier.
            </p>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#0B3D2E]/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                  Package Overview
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C2220]">
                  Compare Both Saudi Airways Departures
                </h2>
              </div>
              <p className="text-xs text-[#1C2220]/65">
                All fares listed in Pakistani Rupees (PKR) per pilgrim
              </p>
            </div>

            <div className="overflow-x-auto border border-[#0B3D2E]/12 rounded-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F5F1E8] border-b border-[#0B3D2E]/12 text-xs uppercase tracking-wider text-[#0B3D2E]">
                    <th className="py-4 px-5 font-semibold">Package</th>
                    <th className="py-4 px-5 font-semibold">Duration</th>
                    <th className="py-4 px-5 font-semibold">Makkah / Madinah</th>
                    <th className="py-4 px-5 font-semibold">Carrier & Route</th>
                    <th className="py-4 px-5 font-semibold">Quad Sharing</th>
                    <th className="py-4 px-5 font-semibold">Double Sharing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B3D2E]/10">
                  {UMRAH_PACKAGES.map((pkg) => {
                    const isActive = pkg.id === activePackage.id;
                    return (
                      <tr
                        key={pkg.id}
                        className={`transition-colors ${
                          isActive ? 'bg-[#0B3D2E]/[0.03]' : 'hover:bg-[#F9F7F2]'
                        }`}
                      >
                        <td className="py-4 px-5 font-medium text-[#1C2220] min-w-[260px]">
                          <button
                            type="button"
                            onClick={() => onSelectPackage(pkg.id)}
                            className="text-left font-semibold text-[#0B3D2E] hover:underline cursor-pointer"
                          >
                            {pkg.title}
                          </button>
                        </td>
                        <td className="py-4 px-5 tabular-nums whitespace-nowrap">
                          {pkg.durationDays} Days
                        </td>
                        <td className="py-4 px-5 tabular-nums whitespace-nowrap">
                          {pkg.makkahNights}N Makkah · {pkg.madinahNights}N Madinah
                        </td>
                        <td className="py-4 px-5 whitespace-nowrap">
                          {pkg.airline} ({pkg.route})
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0B3D2E] tabular-nums whitespace-nowrap">
                          {formatPkr(pkg.ratesPkr.quad)}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0B3D2E] tabular-nums whitespace-nowrap">
                          {formatPkr(pkg.ratesPkr.double)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Interactive Package Explorer */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Interactive Package Switcher */}
          <div
            role="tablist"
            aria-label="Choose Umrah package details"
            className="flex flex-col sm:flex-row gap-3 p-1.5 bg-[#EFEAE0] rounded-sm max-w-2xl"
          >
            {UMRAH_PACKAGES.map((pkg) => {
              const selected = pkg.id === activePackage.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`flex-1 py-3 px-5 text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0B3D2E] ${
                    selected
                      ? 'bg-[#0B3D2E] text-white shadow-sm'
                      : 'text-[#1C2220]/75 hover:text-[#0B3D2E]'
                  }`}
                >
                  {pkg.shortTitle} · {pkg.airline}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Main Itinerary & Inclusions */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#0B3D2E]/80 tabular-nums">
                  <span>{activePackage.route}</span>
                  <span aria-hidden="true" className="text-[#C9A227]">
                    ·
                  </span>
                  <span>{activePackage.airline}</span>
                  <span aria-hidden="true" className="text-[#C9A227]">
                    ·
                  </span>
                  <span>{activePackage.baggageAllowance}</span>
                </div>

                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#1C2220] leading-[1.15] text-balance">
                  {activePackage.title}
                </h2>
                <GoldLineReveal className="mt-5 max-w-sm" />
                <p className="mt-5 text-base leading-relaxed text-[#1C2220]/80">
                  {activePackage.summary}
                </p>
              </div>

              {/* Dual Sanctuary Visual Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-white border border-[#0B3D2E]/12 rounded-sm overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#0B3D2E]">
                    <img
                      src={activePackage.imagePath}
                      alt={activePackage.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 text-xs">
                    <p className="font-semibold text-[#0B3D2E] uppercase tracking-wider">
                      Makkah al-Mukarramah · {activePackage.makkahNights} Nights
                    </p>
                    <p className="mt-1 text-[#1C2220]/70">
                      {activePackage.hotelProximityMakkah}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#0B3D2E]/12 rounded-sm overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#0B3D2E]">
                    <img
                      src={activePackage.secondaryImagePath}
                      alt="Sacred sanctuary architecture in Madinah and Makkah"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 text-xs">
                    <p className="font-semibold text-[#0B3D2E] uppercase tracking-wider">
                      Madinah al-Munawwarah · {activePackage.madinahNights} Nights
                    </p>
                    <p className="mt-1 text-[#1C2220]/70">
                      {activePackage.hotelProximityMadinah}
                    </p>
                  </div>
                </div>
              </div>

              {/* Day-by-Day Chronological Schedule */}
              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-9">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2220]">
                  Journey Schedule & Itinerary
                </h3>
                <div className="mt-6 divide-y divide-[#0B3D2E]/10">
                  {activePackage.itinerary.map((step) => (
                    <div
                      key={step.phase}
                      className="py-5 first:pt-2 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                    >
                      <div className="sm:col-span-3">
                        <p className="text-sm font-semibold text-[#0B3D2E] tabular-nums">
                          {step.phase}
                        </p>
                        <p className="text-xs text-[#1C2220]/60 mt-0.5">{step.location}</p>
                      </div>
                      <div className="sm:col-span-9">
                        <h4 className="font-display text-xl font-semibold text-[#1C2220]">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#1C2220]/75">
                          {step.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Inclusions */}
              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-9">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C2220]">
                  What This Package Includes
                </h3>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-sm text-[#1C2220]/85">
                  {activePackage.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sticky Reservation Estimator & Visa Checklist */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white border border-[#0B3D2E]/15 rounded-sm p-7 sm:p-8 shadow-[0_14px_40px_rgba(11,61,46,0.06)]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  <Plane className="w-4 h-4" aria-hidden="true" />
                  <span>{activePackage.airline}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1C2220]">
                  Configure Room & Pilgrims
                </h3>

                {/* Occupancy Selection */}
                <div className="mt-6 space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]">
                    Room Sharing Tier
                  </span>
                  <div className="space-y-2">
                    {(['quad', 'triple', 'double'] as OccupancyType[]).map((tier) => {
                      const active = occupancy === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setOccupancy(tier)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-sm border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0B3D2E] text-white border-[#0B3D2E]'
                              : 'bg-[#F9F7F2] text-[#1C2220] border-[#0B3D2E]/15 hover:border-[#0B3D2E]/40'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold">
                              {OCCUPANCY_LABELS[tier].label}
                            </p>
                            <p
                              className={`text-xs ${
                                active ? 'text-white/75' : 'text-[#1C2220]/60'
                              }`}
                            >
                              {OCCUPANCY_LABELS[tier].detail}
                            </p>
                          </div>
                          <span className="font-semibold text-sm tabular-nums">
                            {formatPkr(activePackage.ratesPkr[tier])}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Travelers Count */}
                <div className="mt-6">
                  <label
                    htmlFor="estimator-travelers"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E] mb-2"
                  >
                    Number of Pilgrims
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Decrease pilgrim count"
                      onClick={() => setTravelersCount((n) => Math.max(1, n - 1))}
                      className="w-11 h-11 flex items-center justify-center border border-[#0B3D2E]/25 rounded-sm text-[#0B3D2E] hover:bg-[#F5F1E8] cursor-pointer font-semibold"
                    >
                      -
                    </button>
                    <input
                      id="estimator-travelers"
                      type="number"
                      min={1}
                      max={20}
                      value={travelersCount}
                      onChange={(e) => {
                        const parsed = Number.parseInt(e.target.value, 10);
                        if (!Number.isNaN(parsed)) {
                          setTravelersCount(Math.min(20, Math.max(1, parsed)));
                        }
                      }}
                      className="w-20 h-11 text-center border border-[#0B3D2E]/25 rounded-sm bg-[#F9F7F2] text-sm font-semibold tabular-nums"
                    />
                    <button
                      type="button"
                      aria-label="Increase pilgrim count"
                      onClick={() => setTravelersCount((n) => Math.min(20, n + 1))}
                      className="w-11 h-11 flex items-center justify-center border border-[#0B3D2E]/25 rounded-sm text-[#0B3D2E] hover:bg-[#F5F1E8] cursor-pointer font-semibold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Estimate Display */}
                {estimate && (
                  <div className="mt-6 pt-6 border-t border-[#0B3D2E]/10 space-y-2">
                    <div className="flex justify-between text-xs text-[#1C2220]/70 tabular-nums">
                      <span>
                        {OCCUPANCY_LABELS[occupancy].label} × {travelersCount}{' '}
                        {travelersCount === 1 ? 'Pilgrim' : 'Pilgrims'}
                      </span>
                      <span>{estimate.formattedPerPerson} each</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-semibold text-[#1C2220]">
                        Estimated Total
                      </span>
                      <span className="font-display text-3xl font-semibold text-[#0B3D2E] tabular-nums">
                        {estimate.formattedTotal}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onReservePackage(activePackage.id, occupancy, travelersCount)
                  }
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]"
                >
                  <span>Reserve This Package</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Visa Document Checklist */}
              <div className="bg-white border border-[#0B3D2E]/12 rounded-sm p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]">
                  <FileCheck2 className="w-4 h-4 text-[#C9A227]" aria-hidden="true" />
                  <span>Umrah Visa Preparation</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#1C2220]/75">
                  {VISA_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

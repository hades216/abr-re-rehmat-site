import React, { useState } from 'react';
import { ArrowRight, Check, Plane } from 'lucide-react';
import {
  OCCUPANCY_LABELS,
  type OccupancyType,
  type UmrahPackage,
} from '../data/umrahPackages';
import { formatPkr } from '../utils/inquiryLogic';

interface PackageCardProps {
  pkg: UmrahPackage;
  onInspectPackage: (packageId: UmrahPackage['id']) => void;
  onRequestReservation: (packageId: UmrahPackage['id'], occupancy: OccupancyType) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  onInspectPackage,
  onRequestReservation,
}) => {
  const [selectedOccupancy, setSelectedOccupancy] = useState<OccupancyType>('quad');
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white border border-[#0B3D2E]/12 rounded-sm overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(11,61,46,0.1)] flex flex-col">
      {/* 4:3 Editorial Media Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B3D2E]">
        {!imgError ? (
          <img
            src={pkg.imagePath}
            alt={pkg.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B3D2E] to-[#082E22] text-white">
            <Plane className="w-8 h-8 text-[#C9A227] mb-3" />
            <p className="font-display text-2xl">{pkg.shortTitle}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06241B]/75 via-[#06241B]/20 to-transparent"
        />
        <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-white/95 font-medium tracking-wide">
          <span>{pkg.route}</span>
          <span className="text-[#DFC36B]">{pkg.airline}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-7 sm:p-8 flex-1 flex flex-col">
        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#0B3D2E]/75 tabular-nums mb-3">
          <span>{pkg.durationDays} Days Total</span>
          <span aria-hidden="true" className="text-[#C9A227]">
            ·
          </span>
          <span>{pkg.makkahNights} Nights Makkah</span>
          <span aria-hidden="true" className="text-[#C9A227]">
            ·
          </span>
          <span>{pkg.madinahNights} Nights Madinah</span>
        </div>

        <h3 className="font-display text-2xl sm:text-[28px] leading-[1.22] font-semibold text-[#1C2220] text-balance">
          {pkg.title}
        </h3>

        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#1C2220]/75">
          {pkg.summary}
        </p>

        {/* Occupancy Switcher */}
        <div className="mt-6 pt-6 border-t border-[#0B3D2E]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E]/70">
              Room Sharing Tier
            </span>
            <span className="text-xs text-[#1C2220]/65">
              {OCCUPANCY_LABELS[selectedOccupancy].detail}
            </span>
          </div>

          <div
            role="group"
            aria-label={`Select room sharing for ${pkg.shortTitle}`}
            className="grid grid-cols-3 gap-1.5 p-1 bg-[#F5F1E8] rounded-sm"
          >
            {(['quad', 'triple', 'double'] as OccupancyType[]).map((tier) => {
              const active = selectedOccupancy === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedOccupancy(tier)}
                  className={`py-2 px-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B3D2E] ${
                    active
                      ? 'bg-[#0B3D2E] text-white shadow-sm'
                      : 'text-[#1C2220]/80 hover:text-[#0B3D2E]'
                  }`}
                >
                  {tier.charAt(0).toUpperCase() + tier.slice(1)}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-xs text-[#1C2220]/65">Per Pilgrim Starting Fare</span>
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3D2E] tabular-nums">
              {formatPkr(pkg.ratesPkr[selectedOccupancy])}
            </span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="mt-6 space-y-2.5 text-sm text-[#1C2220]/85 flex-1">
          {pkg.inclusions.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-8 pt-6 border-t border-[#0B3D2E]/10 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onRequestReservation(pkg.id, selectedOccupancy)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0B3D2E] hover:bg-[#114D3B] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]"
          >
            <span>Request Reservation</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onInspectPackage(pkg.id)}
            className="inline-flex items-center justify-center py-3 px-5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E] border border-[#0B3D2E]/25 hover:border-[#0B3D2E] hover:bg-[#F5F1E8] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]"
          >
            Full Itinerary
          </button>
        </div>
      </div>
    </article>
  );
};

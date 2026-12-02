import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { ServiceCategoryId } from '../data/companyInfo';
import {
  OCCUPANCY_LABELS,
  UMRAH_PACKAGES,
  type OccupancyType,
  type UmrahPackage,
} from '../data/umrahPackages';
import {
  calculatePackageEstimate,
  SERVICE_LABELS,
  VALID_SERVICE_TYPES,
  validateInquiry,
  type InquiryInput,
} from '../utils/inquiryLogic';

interface InquiryFormProps {
  initialServiceType?: ServiceCategoryId;
  initialPackageId?: UmrahPackage['id'];
  initialOccupancy?: OccupancyType;
  initialTravelersCount?: number;
}

interface SubmittedConfirmation {
  referenceCode: string;
  serviceType: ServiceCategoryId;
  serviceLabel: string;
  packageTitle: string;
  occupancyLabel: string;
  travelersCount: number;
  departureMonth: string;
  estimatedTotal: string;
  fullName: string;
  email: string;
}

const DEPARTURE_WINDOWS = [
  'December 2026',
  'January 2027',
  'February 2027 (Sha’ban)',
  'March 2027 (Ramadan)',
  'April 2027 (Shawwal)',
  'Flexible / Need Advice',
];

const SERVICE_OPTIONS_MAP: Record<Exclude<ServiceCategoryId, 'umrah-packages'>, string[]> = {
  'air-ticket': [
    'Saudi Airways — Islamabad / Lahore / Karachi to Jeddah or Madinah',
    'Etihad Airways — Pakistan to Abu Dhabi / GCC / Worldwide',
    'PIA / Emirates / Qatar Airways — One-Way, Return or Multi-City',
    'Umrah Group Return Fare Inquiry (Adult, Child & Infant)',
  ],
  'hotel-booking': [
    'Makkah al-Mukarramah — Haram-Adjacent Hotels',
    'Madinah al-Munawwarah — Central Markaziyah Hotels',
    'Makkah & Madinah Combined Stay Voucher',
    'Dubai / Abu Dhabi / Riyadh / International Hotel Booking',
  ],
  'tour-packages': [
    'Dubai & UAE Family Holiday Package',
    'Turkey (Istanbul & Cappadocia) Guided Tour',
    'Malaysia / Baku International Package',
    'Northern Pakistan Executive Family Tour',
  ],
  'travel-insurance': [
    'Schengen / Europe Embassy-Approved Travel Insurance',
    'Saudi Umrah & GCC Medical Travel Cover',
    'Worldwide Family & Senior Citizen Travel Insurance',
    'Annual Multi-Trip Business Coverage',
  ],
  ziyarats: [
    'Makkah & Madinah Guided Ziyarats (Private Coach)',
    'Makkah & Madinah Family Group Ziyarats',
    'Iraq Sacred Ziyarat (Karbala, Najaf & Baghdad)',
    'Jordan & Jerusalem Historic Ziyarat Circuit',
  ],
};

export const InquiryForm: React.FC<InquiryFormProps> = ({
  initialServiceType = 'umrah-packages',
  initialPackageId = 'umrah-21-days',
  initialOccupancy = 'quad',
  initialTravelersCount = 2,
}) => {
  const getDefaultServiceOption = (service: ServiceCategoryId) =>
    service === 'umrah-packages'
      ? ''
      : SERVICE_OPTIONS_MAP[service][0];

  const [formData, setFormData] = useState<InquiryInput>({
    serviceType: initialServiceType,
    serviceOption: getDefaultServiceOption(initialServiceType),
    fullName: '',
    email: '',
    phone: '',
    packageId: initialPackageId,
    occupancy: initialOccupancy,
    travelersCount: initialTravelersCount,
    departureMonth: DEPARTURE_WINDOWS[1],
    passportReady: true,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmittedConfirmation | null>(null);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      serviceType: initialServiceType,
      serviceOption:
        initialServiceType === 'umrah-packages'
          ? ''
          : SERVICE_OPTIONS_MAP[initialServiceType][0],
      packageId: initialPackageId,
      occupancy: initialOccupancy,
      travelersCount: initialTravelersCount,
    }));
    setConfirmation(null);
  }, [initialServiceType, initialPackageId, initialOccupancy, initialTravelersCount]);

  const activeService = (formData.serviceType as ServiceCategoryId) || 'umrah-packages';
  const isUmrah = activeService === 'umrah-packages';

  const estimate = isUmrah
    ? calculatePackageEstimate(
        formData.packageId,
        formData.occupancy,
        formData.travelersCount
      )
    : null;

  const handleSelectService = (nextService: ServiceCategoryId) => {
    setErrors({});
    setServerError('');
    setFormData((prev) => ({
      ...prev,
      serviceType: nextService,
      serviceOption:
        nextService === 'umrah-packages' ? '' : SERVICE_OPTIONS_MAP[nextService][0],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const validation = validateInquiry(formData);
    if (!validation.valid || !validation.sanitized) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const payload = await response.json();
      if (!response.ok) {
        if (payload?.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
        }
        setServerError(
          payload?.message || 'Unable to register your inquiry right now. Please try again.'
        );
        return;
      }

      const occKey = validation.sanitized.occupancy;
      setConfirmation({
        referenceCode: payload.referenceCode,
        serviceType: validation.sanitized.serviceType,
        serviceLabel: validation.sanitized.serviceLabel,
        packageTitle: validation.sanitized.packageTitle,
        occupancyLabel: OCCUPANCY_LABELS[occKey].label,
        travelersCount: validation.sanitized.travelersCount,
        departureMonth: validation.sanitized.departureMonth,
        estimatedTotal: estimate?.formattedTotal ?? 'Quotation Provided by Desk',
        fullName: validation.sanitized.fullName,
        email: validation.sanitized.email,
      });
    } catch {
      setServerError(
        'Connection interrupted while submitting your inquiry. Please verify your network and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#0B3D2E]/15 rounded-sm p-8 sm:p-10 shadow-[0_12px_36px_rgba(11,61,46,0.06)]"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#0B3D2E] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
              {confirmation.serviceLabel} Request Recorded
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#1C2220] mt-1">
              JazakAllahu Khayran, {confirmation.fullName}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1C2220]/75">
              Our Islamabad desk (+92 308 0002945 / +92 309 7862945) has received your{' '}
              {confirmation.serviceLabel.toLowerCase()} request and will contact you shortly with
              confirmed schedules and formal documentation.
            </p>
          </div>
        </div>

        <dl className="mt-8 pt-6 border-t border-[#0B3D2E]/10 grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#1C2220]/55">
              Inquiry Reference
            </dt>
            <dd className="mt-1 font-semibold text-[#0B3D2E] tabular-nums">
              {confirmation.referenceCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#1C2220]/55">
              {confirmation.serviceType === 'umrah-packages'
                ? 'Estimated Package Total'
                : 'Service Category'}
            </dt>
            <dd className="mt-1 font-semibold text-[#0B3D2E] tabular-nums">
              {confirmation.serviceType === 'umrah-packages'
                ? confirmation.estimatedTotal
                : confirmation.serviceLabel}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-wider text-[#1C2220]/55">
              Selected Service / Itinerary
            </dt>
            <dd className="mt-1 font-medium text-[#1C2220]">{confirmation.packageTitle}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#1C2220]/55">
              {confirmation.serviceType === 'umrah-packages'
                ? 'Accommodation & Pilgrims'
                : 'Travelers'}
            </dt>
            <dd className="mt-1 text-[#1C2220] tabular-nums">
              {confirmation.serviceType === 'umrah-packages'
                ? `${confirmation.occupancyLabel} · ${confirmation.travelersCount} ${
                    confirmation.travelersCount === 1 ? 'Pilgrim' : 'Pilgrims'
                  }`
                : `${confirmation.travelersCount} ${
                    confirmation.travelersCount === 1 ? 'Traveler' : 'Travelers'
                  }`}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[#1C2220]/55">
              Preferred Window
            </dt>
            <dd className="mt-1 text-[#1C2220]">{confirmation.departureMonth}</dd>
          </div>
        </dl>

        <div className="mt-8 pt-6 border-t border-[#0B3D2E]/10">
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setFormData((prev) => ({ ...prev, fullName: '', email: '', phone: '', notes: '' }));
            }}
            className="inline-flex items-center justify-center py-2.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#0B3D2E] border border-[#0B3D2E]/25 hover:bg-[#F5F1E8] rounded-sm transition-colors cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#0B3D2E]/12 rounded-sm p-7 sm:p-10 shadow-[0_12px_36px_rgba(11,61,46,0.05)] space-y-6"
    >
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#1C2220]">
          Travel & Umrah Booking Request
        </h2>
        <p className="mt-2 text-sm text-[#1C2220]/70">
          Choose any of our six services below. Every request receives a prompt formal quote
          from our Gulberg Greens, Islamabad office.
        </p>
      </div>

      {/* Service Selector (6 Services) */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]">
          Select Service
        </span>
        <div
          role="group"
          aria-label="Select travel service"
          className="grid grid-cols-2 sm:grid-cols-3 gap-2"
        >
          {VALID_SERVICE_TYPES.map((serviceId) => {
            const active = activeService === serviceId;
            return (
              <button
                key={serviceId}
                type="button"
                onClick={() => handleSelectService(serviceId)}
                className={`px-3 py-2.5 text-xs font-semibold text-left rounded-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B3D2E] text-white border-[#0B3D2E]'
                    : 'bg-[#F9F7F2] text-[#1C2220]/80 border-[#0B3D2E]/15 hover:border-[#0B3D2E]/40'
                }`}
              >
                {SERVICE_LABELS[serviceId]}
              </button>
            );
          })}
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-sm text-sm text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {isUmrah ? (
        <>
          {/* Umrah Package Selection */}
          <div className="space-y-2">
            <label
              htmlFor="inquiry-package"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
            >
              Select Umrah Package
            </label>
            <select
              id="inquiry-package"
              value={formData.packageId}
              onChange={(e) => setFormData({ ...formData, packageId: e.target.value })}
              className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
            >
              {UMRAH_PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.title}
                </option>
              ))}
            </select>
            {errors.packageId && (
              <p className="text-xs text-red-700">{errors.packageId}</p>
            )}
          </div>

          {/* Occupancy + Travelers + Departure */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-2">
              <label
                htmlFor="inquiry-occupancy"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Room Sharing
              </label>
              <select
                id="inquiry-occupancy"
                value={formData.occupancy}
                onChange={(e) => setFormData({ ...formData, occupancy: e.target.value })}
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
              >
                <option value="quad">Quad Sharing</option>
                <option value="triple">Triple Sharing</option>
                <option value="double">Double Sharing</option>
              </select>
              {errors.occupancy && (
                <p className="text-xs text-red-700">{errors.occupancy}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-travelers"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Pilgrims
              </label>
              <input
                id="inquiry-travelers"
                type="number"
                min={1}
                max={20}
                value={formData.travelersCount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    travelersCount: Number.parseInt(e.target.value, 10) || 1,
                  })
                }
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] tabular-nums focus:outline-none focus:border-[#0B3D2E]"
              />
              {errors.travelersCount && (
                <p className="text-xs text-red-700">{errors.travelersCount}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-departure"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Departure Month
              </label>
              <select
                id="inquiry-departure"
                value={formData.departureMonth}
                onChange={(e) => setFormData({ ...formData, departureMonth: e.target.value })}
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
              >
                {DEPARTURE_WINDOWS.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
              {errors.departureMonth && (
                <p className="text-xs text-red-700">{errors.departureMonth}</p>
              )}
            </div>
          </div>

          {estimate && (
            <div className="px-5 py-4 bg-[#F5F1E8] border border-[#C9A227]/35 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-xs text-[#1C2220]/75">
                <span className="font-semibold text-[#0B3D2E]">Indicative Package Estimate</span>
                <span aria-hidden="true" className="mx-2 text-[#C9A227]">
                  ·
                </span>
                <span className="tabular-nums">
                  {estimate.formattedPerPerson} per pilgrim
                </span>
              </div>
              <div className="font-display text-2xl font-semibold text-[#0B3D2E] tabular-nums">
                {estimate.formattedTotal}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="space-y-2">
            <label
              htmlFor="inquiry-service-option"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
            >
              {SERVICE_LABELS[activeService]} Preference
            </label>
            <select
              id="inquiry-service-option"
              value={formData.serviceOption ?? ''}
              onChange={(e) => setFormData({ ...formData, serviceOption: e.target.value })}
              className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
            >
              {SERVICE_OPTIONS_MAP[activeService].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.serviceOption && (
              <p className="text-xs text-red-700">{errors.serviceOption}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label
                htmlFor="inquiry-travelers"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Number of Travelers
              </label>
              <input
                id="inquiry-travelers"
                type="number"
                min={1}
                max={20}
                value={formData.travelersCount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    travelersCount: Number.parseInt(e.target.value, 10) || 1,
                  })
                }
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] tabular-nums focus:outline-none focus:border-[#0B3D2E]"
              />
              {errors.travelersCount && (
                <p className="text-xs text-red-700">{errors.travelersCount}</p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="inquiry-departure"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
              >
                Preferred Travel Window
              </label>
              <select
                id="inquiry-departure"
                value={formData.departureMonth}
                onChange={(e) => setFormData({ ...formData, departureMonth: e.target.value })}
                className="w-full px-3.5 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] focus:outline-none focus:border-[#0B3D2E]"
              >
                {DEPARTURE_WINDOWS.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
              {errors.departureMonth && (
                <p className="text-xs text-red-700">{errors.departureMonth}</p>
              )}
            </div>
          </div>
        </>
      )}

      {/* Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2 sm:col-span-2">
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
          >
            Full Name (As per Passport / CNIC)
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            placeholder="e.g., Muhammad Tariq Mahmood"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] placeholder:text-[#1C2220]/40 focus:outline-none focus:border-[#0B3D2E]"
          />
          {errors.fullName && (
            <p className="text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="inquiry-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
          >
            Mobile / WhatsApp Number
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            required
            placeholder="+92 308 0002945"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] placeholder:text-[#1C2220]/40 tabular-nums focus:outline-none focus:border-[#0B3D2E]"
          />
          {errors.phone && (
            <p className="text-xs text-red-700">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="inquiry-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
          >
            Email Address
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            placeholder="name@example.pk"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] placeholder:text-[#1C2220]/40 focus:outline-none focus:border-[#0B3D2E]"
          />
          {errors.email && (
            <p className="text-xs text-red-700">{errors.email}</p>
          )}
        </div>
      </div>

      {isUmrah && (
        <div className="flex items-start gap-3 pt-1">
          <input
            id="inquiry-passport"
            type="checkbox"
            checked={formData.passportReady}
            onChange={(e) => setFormData({ ...formData, passportReady: e.target.checked })}
            className="mt-1 h-4 w-4 accent-[#0B3D2E] rounded-sm border-[#0B3D2E]/30 cursor-pointer"
          />
          <label
            htmlFor="inquiry-passport"
            className="text-sm text-[#1C2220]/80 cursor-pointer leading-relaxed"
          >
            All traveling pilgrims hold valid Pakistani machine-readable passports (with at least 8
            months remaining validity).
          </label>
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="inquiry-notes"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B3D2E]"
        >
          Requirements, Travel Dates, or Notes (Optional)
        </label>
        <textarea
          id="inquiry-notes"
          rows={3}
          placeholder="Travel dates, hotel tier, preferred branch city (Islamabad, Lahore, Mirpur AJK...), or wheelchair assistance..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full px-4 py-3 text-sm bg-[#F9F7F2] border border-[#0B3D2E]/20 rounded-sm text-[#1C2220] placeholder:text-[#1C2220]/40 focus:outline-none focus:border-[#0B3D2E]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-[#0B3D2E] hover:bg-[#114D3B] disabled:opacity-60 rounded-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3D2E]"
      >
        {submitting ? 'Submitting Request...' : `Submit ${SERVICE_LABELS[activeService]} Request`}
      </button>
    </form>
  );
};

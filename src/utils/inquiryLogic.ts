import type { ServiceCategoryId } from '../data/companyInfo.ts';
import { UMRAH_PACKAGES, type OccupancyType } from '../data/umrahPackages.ts';

export const VALID_SERVICE_TYPES: ServiceCategoryId[] = [
  'umrah-packages',
  'air-ticket',
  'hotel-booking',
  'tour-packages',
  'travel-insurance',
  'ziyarats',
];

export const SERVICE_LABELS: Record<ServiceCategoryId, string> = {
  'umrah-packages': 'Umrah Packages',
  'air-ticket': 'Air Ticket',
  'hotel-booking': 'Hotel Booking',
  'tour-packages': 'Tour Packages',
  'travel-insurance': 'Travel Insurance',
  ziyarats: 'Ziyarats',
};

export interface InquiryInput {
  serviceType?: ServiceCategoryId | string;
  serviceOption?: string;
  fullName: string;
  email: string;
  phone: string;
  packageId: string;
  occupancy: string;
  travelersCount: number;
  departureMonth: string;
  passportReady: boolean;
  notes?: string;
  duration?: string;
  departureCity?: string;
  arrivalCity?: string;
  adults?: number;
  children?: number;
  infants?: number;
  departureDate?: string;
  returnDate?: string;
}

export interface SanitizedInquiry {
  serviceType: ServiceCategoryId;
  serviceLabel: string;
  serviceOption: string;
  fullName: string;
  email: string;
  phone: string;
  packageId: 'umrah-21-days' | 'umrah-15-days';
  packageTitle: string;
  occupancy: OccupancyType;
  travelersCount: number;
  departureMonth: string;
  passportReady: boolean;
  notes: string;
  estimatedTotalPkr: number;
  duration?: string;
  departureCity?: string;
  arrivalCity?: string;
  adults?: number;
  children?: number;
  infants?: number;
  departureDate?: string;
  returnDate?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: SanitizedInquiry;
}

export interface PackageEstimate {
  perPersonPkr: number;
  totalPkr: number;
  formattedPerPerson: string;
  formattedTotal: string;
}

const VALID_OCCUPANCIES: OccupancyType[] = ['sharing', 'quad', 'triple', 'double'];

export function formatPkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function calculatePackageEstimate(
  packageId: string,
  occupancy: string,
  travelersCount: number
): PackageEstimate | null {
  const pkg = UMRAH_PACKAGES.find((item) => item.id === packageId);
  if (!pkg) return null;
  if (!VALID_OCCUPANCIES.includes(occupancy as OccupancyType)) return null;

  const safeTravelers = Number.isFinite(travelersCount)
    ? Math.min(Math.max(Math.trunc(travelersCount), 1), 20)
    : 1;

  const perPersonPkr = pkg.ratesPkr[occupancy as OccupancyType];
  const totalPkr = perPersonPkr * safeTravelers;

  return {
    perPersonPkr,
    totalPkr,
    formattedPerPerson: formatPkr(perPersonPkr),
    formattedTotal: formatPkr(totalPkr),
  };
}

export function validateInquiry(input: Partial<InquiryInput>): ValidationResult {
  const errors: Record<string, string> = {};

  const requestedService = (input.serviceType ?? 'umrah-packages') as ServiceCategoryId;
  const serviceType: ServiceCategoryId = VALID_SERVICE_TYPES.includes(requestedService)
    ? requestedService
    : 'umrah-packages';
  const isUmrah = serviceType === 'umrah-packages';

  const fullName = (input.fullName ?? '').trim();
  if (fullName.length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  const email = (input.email ?? '').trim().toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please provide an email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const rawPhone = (input.phone ?? '').trim();
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (!rawPhone) {
    errors.phone = 'Please provide a phone or WhatsApp number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }

  const pkg = isUmrah
    ? UMRAH_PACKAGES.find((item) => item.id === input.packageId)
    : UMRAH_PACKAGES.find((item) => item.id === input.packageId) ?? UMRAH_PACKAGES[0];

  if (isUmrah && !pkg) {
    errors.packageId = 'Please select one of our Umrah packages.';
  }

  const occupancy: OccupancyType = VALID_OCCUPANCIES.includes(
    input.occupancy as OccupancyType
  )
    ? (input.occupancy as OccupancyType)
    : 'quad';

  if (isUmrah && !VALID_OCCUPANCIES.includes(input.occupancy as OccupancyType)) {
    errors.occupancy = 'Please choose Sharing, Quad, Triple, or Double room sharing.';
  }

  const isAirTicket = serviceType === 'air-ticket';
  const duration = (input.duration ?? '').trim();
  const departureCity = (input.departureCity ?? '').trim();
  const arrivalCity = (input.arrivalCity ?? '').trim();
  const departureDate = (input.departureDate ?? '').trim();
  const returnDate = (input.returnDate ?? '').trim();

  const safeAdults =
    input.adults !== undefined ? Number(input.adults) : undefined;
  const safeChildren =
    input.children !== undefined ? Number(input.children) : undefined;
  const safeInfants =
    input.infants !== undefined ? Number(input.infants) : undefined;

  if (isAirTicket) {
    if (departureCity && arrivalCity && departureCity === arrivalCity) {
      errors.arrivalCity = 'Arrival airport must be different from departure airport.';
    }
    if (!departureDate) {
      errors.departureDate = 'Please select a departure date.';
    }
    if (returnDate && departureDate && returnDate < departureDate) {
      errors.returnDate = 'Return date must be on or after the departure date.';
    }
    if (
      safeAdults !== undefined &&
      (!Number.isInteger(safeAdults) || safeAdults < 1 || safeAdults > 9)
    ) {
      errors.adults = 'Adults must be between 1 and 9.';
    }
    if (
      safeChildren !== undefined &&
      (!Number.isInteger(safeChildren) || safeChildren < 0 || safeChildren > 6)
    ) {
      errors.children = 'Children must be between 0 and 6.';
    }
    if (
      safeInfants !== undefined &&
      (!Number.isInteger(safeInfants) ||
        safeInfants < 0 ||
        safeInfants > (safeAdults ?? 1))
    ) {
      errors.infants = 'Infants cannot exceed the number of adults.';
    }
  }

  const effectiveTravelersCount =
    isAirTicket && safeAdults !== undefined
      ? safeAdults + (safeChildren ?? 0) + (safeInfants ?? 0)
      : Number(input.travelersCount);

  if (
    !Number.isInteger(effectiveTravelersCount) ||
    effectiveTravelersCount < 1 ||
    effectiveTravelersCount > 20
  ) {
    errors.travelersCount = 'Number of travelers must be between 1 and 20.';
  }

  const rawDepartureMonth = (input.departureMonth ?? '').trim();
  const departureMonth =
    rawDepartureMonth || (isAirTicket && departureDate ? departureDate : '');
  if (!departureMonth) {
    errors.departureMonth = 'Please select your preferred departure window.';
  }

  const serviceOption = (input.serviceOption ?? '').trim();
  if (!isUmrah && serviceOption.length < 2) {
    errors.serviceOption = `Please choose a ${SERVICE_LABELS[serviceType]} preference.`;
  }

  const notes = (input.notes ?? '').trim().slice(0, 600);

  if (Object.keys(errors).length > 0 || !pkg) {
    return { valid: false, errors };
  }

  const estimate = isUmrah
    ? calculatePackageEstimate(pkg.id, occupancy, effectiveTravelersCount)
    : null;

  return {
    valid: true,
    errors: {},
    sanitized: {
      serviceType,
      serviceLabel: SERVICE_LABELS[serviceType],
      serviceOption: isUmrah ? pkg.title : serviceOption,
      fullName,
      email,
      phone: rawPhone,
      packageId: pkg.id,
      packageTitle: isUmrah ? pkg.title : `${SERVICE_LABELS[serviceType]} — ${serviceOption}`,
      occupancy,
      travelersCount: effectiveTravelersCount,
      departureMonth,
      passportReady: Boolean(input.passportReady),
      notes,
      estimatedTotalPkr: estimate ? estimate.totalPkr : 0,
      ...(duration ? { duration } : {}),
      ...(departureCity ? { departureCity } : {}),
      ...(arrivalCity ? { arrivalCity } : {}),
      ...(isAirTicket && safeAdults !== undefined ? { adults: safeAdults } : {}),
      ...(isAirTicket && safeChildren !== undefined ? { children: safeChildren } : {}),
      ...(isAirTicket && safeInfants !== undefined ? { infants: safeInfants } : {}),
      ...(isAirTicket && departureDate ? { departureDate } : {}),
      ...(isAirTicket && returnDate ? { returnDate } : {}),
    },
  };
}

export function generateReferenceCode(date = new Date(), suffixNumber?: number): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const suffix =
    typeof suffixNumber === 'number'
      ? String(Math.abs(Math.trunc(suffixNumber)) % 10000).padStart(4, '0')
      : String(Math.floor(1000 + Math.random() * 9000));
  return `AK-${year}${month}-${suffix}`;
}

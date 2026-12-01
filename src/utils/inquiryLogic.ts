import { UMRAH_PACKAGES, type OccupancyType } from '../data/umrahPackages.ts';

export interface InquiryInput {
  fullName: string;
  email: string;
  phone: string;
  packageId: string;
  occupancy: string;
  travelersCount: number;
  departureMonth: string;
  passportReady: boolean;
  notes?: string;
}

export interface SanitizedInquiry {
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

const VALID_OCCUPANCIES: OccupancyType[] = ['quad', 'triple', 'double'];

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

  const pkg = UMRAH_PACKAGES.find((item) => item.id === input.packageId);
  if (!pkg) {
    errors.packageId = 'Please select one of our Umrah packages.';
  }

  const occupancy = input.occupancy as OccupancyType;
  if (!VALID_OCCUPANCIES.includes(occupancy)) {
    errors.occupancy = 'Please choose Quad, Triple, or Double room sharing.';
  }

  const travelersCount = Number(input.travelersCount);
  if (!Number.isInteger(travelersCount) || travelersCount < 1 || travelersCount > 20) {
    errors.travelersCount = 'Number of pilgrims must be between 1 and 20.';
  }

  const departureMonth = (input.departureMonth ?? '').trim();
  if (!departureMonth) {
    errors.departureMonth = 'Please select your preferred departure window.';
  }

  const notes = (input.notes ?? '').trim().slice(0, 600);

  if (Object.keys(errors).length > 0 || !pkg) {
    return { valid: false, errors };
  }

  const estimate = calculatePackageEstimate(pkg.id, occupancy, travelersCount);
  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      email,
      phone: rawPhone,
      packageId: pkg.id,
      packageTitle: pkg.title,
      occupancy,
      travelersCount,
      departureMonth,
      passportReady: Boolean(input.passportReady),
      notes,
      estimatedTotalPkr: estimate ? estimate.totalPkr : 0,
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

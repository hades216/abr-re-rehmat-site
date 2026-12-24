export type OccupancyType = 'sharing' | 'quad' | 'triple' | 'double';

export interface PackageItineraryStep {
  phase: string;
  location: string;
  title: string;
  summary: string;
}

export interface UmrahPackage {
  id: 'umrah-21-days' | 'umrah-15-days';
  title: string;
  shortTitle: string;
  durationDays: number;
  makkahNights: number;
  madinahNights: number;
  route: string;
  departureAirport: string;
  arrivalAirport: string;
  airline: string;
  flightClass: string;
  baggageAllowance: string;
  hotelProximityMakkah: string;
  hotelProximityMadinah: string;
  imagePath: string;
  secondaryImagePath: string;
  imageAlt: string;
  summary: string;
  ratesPkr: Record<OccupancyType, number>;
  inclusions: string[];
  itinerary: PackageItineraryStep[];
}

export const OCCUPANCY_LABELS: Record<OccupancyType, { label: string; detail: string }> = {
  sharing: { label: 'Sharing', detail: 'Shared pilgrim room' },
  quad: { label: 'Quad Sharing', detail: 'Four pilgrims per room' },
  triple: { label: 'Triple Sharing', detail: 'Three pilgrims per room' },
  double: { label: 'Double Sharing', detail: 'Two pilgrims per room' },
};

export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    id: 'umrah-21-days',
    title: '21-Days Umrah Package from Islamabad to Jeddah with Saudi Airways',
    shortTitle: '21-Days Umrah Package',
    durationDays: 21,
    makkahNights: 11,
    madinahNights: 9,
    route: 'Islamabad (ISB) — Jeddah (JED)',
    departureAirport: 'Islamabad International Airport (ISB)',
    arrivalAirport: 'King Abdulaziz International Airport (JED)',
    airline: 'Saudi Airways',
    flightClass: 'Economy Return · Direct Sector',
    baggageAllowance: '2 Pieces × 23 kg + 7 kg Cabin',
    hotelProximityMakkah: 'Walking distance to Masjid al-Haram courtyard',
    hotelProximityMadinah: 'Central Markaziyah near Masjid an-Nabawi',
    imagePath: '/src/assets/images/makkah_sanctuary_view_1796154862509.jpg',
    secondaryImagePath: '/src/assets/images/madinah_nabawi_courtyard_1796154862575.jpg',
    imageAlt: 'Makkah al-Mukarramah colonnades overlooking Masjid al-Haram at dawn',
    summary:
      'An unhurried three-week spiritual journey with extended stays in Makkah al-Mukarramah and Madinah al-Munawwarah, direct Saudi Airways flights from Islamabad to Jeddah, and coordinated ground care throughout.',
    ratesPkr: {
      sharing: 320000,
      quad: 345000,
      triple: 385000,
      double: 445000,
    },
    inclusions: [
      'Round-trip Saudi Airways airfare from Islamabad (ISB) to Jeddah (JED)',
      'Complete Umrah e-Visa processing and biometric appointment guidance',
      '11 nights hotel accommodation in Makkah al-Mukarramah',
      '9 nights hotel accommodation in Madinah al-Munawwarah',
      'Air-conditioned private coach transfers between Jeddah, Makkah, and Madinah',
      'Guided historical Ziyarat tours in both Makkah and Madinah',
      'Dedicated Pakistani & Saudi ground coordinators available 24/7',
    ],
    itinerary: [
      {
        phase: 'Day 01',
        location: 'Islamabad to Jeddah & Makkah',
        title: 'Departure & First Arrival in Makkah',
        summary:
          'Check-in assistance at Islamabad International Airport for your Saudi Airways flight to Jeddah, followed by Ihram welcome and direct coach transfer to your Makkah hotel before performing Umrah.',
      },
      {
        phase: 'Days 02 – 11',
        location: 'Makkah al-Mukarramah',
        title: 'Eleven Nights Near Masjid al-Haram',
        summary:
          'Unrushed days dedicated to prayers at Masjid al-Haram, Tawaf, and reflection, including a guided Ziyarat excursion to Jabal al-Nour, Jabal al-Thawr, Arafat, Mina, and Muzdalifah.',
      },
      {
        phase: 'Day 12',
        location: 'Makkah to Madinah',
        title: 'Journey to the City of the Prophet',
        summary:
          'Morning checkout and comfortable air-conditioned overland transfer along the Hijrah route to Madinah al-Munawwarah with seamless hotel check-in.',
      },
      {
        phase: 'Days 13 – 20',
        location: 'Madinah al-Munawwarah',
        title: 'Nine Nights in the Central Markaziyah',
        summary:
          'Peaceful prayers at Al-Masjid an-Nabawi, Riyad ul-Jannah permit guidance via Nusuk, and guided historical Ziyarat to Masjid Quba, Masjid Qiblatain, and Mount Uhud.',
      },
      {
        phase: 'Day 21',
        location: 'Jeddah to Islamabad',
        title: 'Return Journey Home',
        summary:
          'Scheduled transfer to King Abdulaziz International Airport, Jeddah, with baggage assistance for your return Saudi Airways flight to Islamabad.',
      },
    ],
  },
  {
    id: 'umrah-15-days',
    title: '15-Days Umrah Package from Islamabad to Jeddah with Saudi Airways',
    shortTitle: '15-Days Umrah Package',
    durationDays: 15,
    makkahNights: 8,
    madinahNights: 6,
    route: 'Islamabad (ISB) — Jeddah (JED)',
    departureAirport: 'Islamabad International Airport (ISB)',
    arrivalAirport: 'King Abdulaziz International Airport (JED)',
    airline: 'Saudi Airways',
    flightClass: 'Economy Return · Direct Sector',
    baggageAllowance: '2 Pieces × 23 kg + 7 kg Cabin',
    hotelProximityMakkah: 'Walking distance to Masjid al-Haram courtyard',
    hotelProximityMadinah: 'Central Markaziyah near Masjid an-Nabawi',
    imagePath: '/src/assets/images/madinah_nabawi_courtyard_1796154862575.jpg',
    secondaryImagePath: '/src/assets/images/makkah_sanctuary_view_1796154862509.jpg',
    imageAlt: 'Al-Masjid an-Nabawi courtyard and Green Dome in Madinah al-Munawwarah at golden hour',
    summary:
      'Designed for professionals and families seeking a focused two-week pilgrimage with direct Saudi Airways Islamabad–Jeddah flights, close-proximity hotels, and structured Ziyarat coordination.',
    ratesPkr: {
      sharing: 275000,
      quad: 295000,
      triple: 330000,
      double: 385000,
    },
    inclusions: [
      'Round-trip Saudi Airways airfare from Islamabad (ISB) to Jeddah (JED)',
      'Complete Umrah e-Visa processing and biometric guidance',
      '8 nights hotel accommodation in Makkah al-Mukarramah',
      '6 nights hotel accommodation in Madinah al-Munawwarah',
      'Air-conditioned coach transfers across Jeddah, Makkah, and Madinah',
      'Guided Ziyarat in Makkah and Madinah with Urdu & English assistance',
      '24/7 ground coordination in Pakistan and Saudi Arabia',
    ],
    itinerary: [
      {
        phase: 'Day 01',
        location: 'Islamabad to Jeddah & Makkah',
        title: 'Direct Saudi Airways Departure',
        summary:
          'Airport facilitation at Islamabad International Airport, direct Saudi Airways arrival in Jeddah, and escorted transfer to your Makkah accommodation for Umrah preparation.',
      },
      {
        phase: 'Days 02 – 08',
        location: 'Makkah al-Mukarramah',
        title: 'Eight Nights in Makkah al-Mukarramah',
        summary:
          'Dedicated time for worship inside Masjid al-Haram, Friday Jumuah prayers, and an organized half-day Ziyarat covering key historic sites around Makkah.',
      },
      {
        phase: 'Day 09',
        location: 'Makkah to Madinah',
        title: 'Intercity Coach Transfer to Madinah',
        summary:
          'Scheduled departure from Makkah in air-conditioned comfort with luggage handling straight to your Madinah Markaziyah hotel.',
      },
      {
        phase: 'Days 10 – 14',
        location: 'Madinah al-Munawwarah',
        title: 'Six Nights Near Masjid an-Nabawi',
        summary:
          'Tranquil days within walking distance of Masjid an-Nabawi, Nusuk Rawdah guidance, and historical visits to Masjid Quba, Uhud, and Masjid al-Jumuah.',
      },
      {
        phase: 'Day 15',
        location: 'Jeddah to Islamabad',
        title: 'Departure for Islamabad',
        summary:
          'Coordinated airport transfer to Jeddah for your Saudi Airways return flight back to Islamabad International Airport.',
      },
    ],
  },
];

export function getPackageById(id: string): UmrahPackage | undefined {
  return UMRAH_PACKAGES.find((pkg) => pkg.id === id);
}

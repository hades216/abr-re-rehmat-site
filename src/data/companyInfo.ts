export interface BranchOffice {
  city: string;
  region: string;
  role: string;
}

export type ServiceCategoryId =
  | 'umrah-packages'
  | 'air-ticket'
  | 'hotel-booking'
  | 'tour-packages'
  | 'travel-insurance'
  | 'ziyarats';

export interface TravelServiceItem {
  id: ServiceCategoryId;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  actionLabel: string;
}

export const COMPANY_INFO = {
  brandTitle: 'ABR E KARAM AVIATION',
  officeName: 'Abr E Karam Aviation Travel and Tours',
  phones: ['+92 308 0002945', '+92 309 7862945'] as const,
  emails: ['abrekaramaviation@gmail.com', 'info.abrekaramtravels@gmail.com'] as const,
  headOfficeAddress:
    'Office No. 10, 2nd Floor, Gulberg Icon 2, Gulberg Greens Block A Gulberg Greens, Islamabad',
  officeHours: 'Monday – Saturday · 10:00 AM – 7:00 PM PKT',
  googleMapsUrl:
    'https://www.google.com/maps/place/Abr+E+Karam+Aviation+Travel+and+Tours/@33.6165534,73.1669331,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfeb900eab5c25:0x3d92aea4e07843ce!8m2!3d33.6165534!4d73.1669331',
  coords: {
    lat: 33.6165534,
    lng: 73.1669331,
  },
  instagramUrl: 'https://www.instagram.com/abrekaramaviation/',
  instagramHandle: '@abrekaramaviation',
  facebookUrl: 'https://www.facebook.com/AbrEKaramAviation',
  facebookHandle: 'AbrEKaramAviation',
  tiktokUrl: 'https://www.tiktok.com/@abrekaramaviation',
  tiktokHandle: '@abrekaramaviation',
};

export const REGIONAL_OFFICES: BranchOffice[] = [
  { city: 'Lahore', region: 'Punjab', role: 'Regional Travel & Umrah Desk' },
  { city: 'Kot Momin', region: 'Punjab', role: 'Sargodha District Branch' },
  { city: 'Lalamusa', region: 'Punjab', role: 'Gujrat Highway Branch' },
  { city: 'Jalalpur Jattan', region: 'Punjab', role: 'Passenger & Visa Support' },
  { city: 'Jalalpur Sharif', region: 'Punjab', role: 'Regional Travel & Umrah Desk' },
  { city: 'Dina Jhelum', region: 'Punjab', role: 'Jhelum Division Desk' },
  { city: 'Chakswari AJK', region: 'Azad Kashmir', role: 'AJK Pilgrimage & Ticketing' },
  { city: 'Dadyal AJK', region: 'Azad Kashmir', role: 'Mirpur District Branch' },
  { city: 'Mirpur AJK', region: 'Azad Kashmir', role: 'UK & Gulf Ticketing Desk' },
  { city: 'Charhoi AJK', region: 'Azad Kashmir', role: 'AJK Ticketing & Pilgrimage' },
];

export const TRAVEL_SERVICES: TravelServiceItem[] = [
  {
    id: 'air-ticket',
    title: 'Air Ticket',
    subtitle: 'One-Way, Return & Multi-City',
    description:
      'Authorized ticketing for Saudi Airlines, Etihad Airways, PIA, Qatar Airways, and Emirates for Adults, Children, and Infants.',
    highlights: [
      'One-Way, Return & Multi-City itineraries',
      'Adult, Child & Infant ticket inquiries',
      'Umrah, Gulf, UK & Worldwide sectors',
    ],
    actionLabel: 'Search & Book Flights',
  },
  {
    id: 'umrah-packages',
    title: 'Umrah Packages',
    subtitle: '15-Days & 21-Days Programs',
    description:
      'Structured Umrah departures from Islamabad to Jeddah aboard Saudi Airways with e-visa processing and sanctuary-adjacent hotels.',
    highlights: [
      'Sharing, Quad, Triple & Double options',
      'Walking-distance Makkah & Madinah hotels',
      'Coordinated ground transfers & care',
    ],
    actionLabel: 'Request Umrah Booking',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking',
    subtitle: 'Haramain & Worldwide Stays',
    description:
      'Confirmed hotel reservations in Makkah, Madinah, Dubai, Abu Dhabi, Riyadh, Istanbul, and international destinations.',
    highlights: [
      'Haram-view & Markaziyah properties',
      'Family suites & elderly-accessible floors',
      'Confirmed vouchers for visa compliance',
    ],
    actionLabel: 'Book Hotel Stay',
  },
  {
    id: 'tour-packages',
    title: 'Tour Packages',
    subtitle: 'Domestic & International Holidays',
    description:
      'Curated family holidays, honeymoon itineraries, and guided group tours across Dubai, Turkey, Malaysia, Saudi Arabia, and Northern Pakistan.',
    highlights: [
      'Flights, hotels & airport transfers bundled',
      'Custom family & corporate group dates',
      'Custom holiday quotations on query',
    ],
    actionLabel: 'Plan Tour Package',
  },
  {
    id: 'travel-insurance',
    title: 'Travel Insurance',
    subtitle: 'Schengen, Worldwide & Domestic Cover',
    description:
      'Comprehensive travel insurance plans covering Schengen Countries, Rest Of World, Worldwide, Coverage Plans, PAK CARE, and Domestic Travel.',
    highlights: [
      'Schengen Countries & Rest Of World cover',
      'Worldwide & Coverage Plans',
      'PAK CARE & Domestic Travel protection',
    ],
    actionLabel: 'Get Insurance Quote',
  },
  {
    id: 'ziyarats',
    title: 'Ziyarats',
    subtitle: 'Makkah, Madinah & Sacred Sites',
    description:
      'Guided spiritual Ziyarat arrangements covering historic mosques and landmarks in Makkah al-Mukarramah, Madinah al-Munawwarah, Iraq, and Jordan.',
    highlights: [
      'Air-conditioned private & group coaches',
      'Knowledgeable Urdu & English guides',
      'Scheduled around daily Haram prayer times',
    ],
    actionLabel: 'Arrange Ziyarats',
  },
];

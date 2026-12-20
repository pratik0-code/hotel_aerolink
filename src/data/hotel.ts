export type RoomKey = 'basic' | 'standard' | 'deluxe';
export type RoomFilter = 'all' | 'basic' | 'standard' | 'deluxe';

export interface Room {
  key: RoomKey;
  tag: string;
  name: string;
  meta: string;
  occupancyLabel: string;
  shortMeta: string;
  price: number;
  floors: string[];
  roomCount: number;
  roomUnits: string[];
  image: string;
  alt: string;
  categories: Exclude<RoomFilter, 'all'>[];
  cardDescription: string;
  description: string;
  amenities: string[];
}

export interface FloorInfo {
  id: string;
  floorLabel: string;
  roomCount: number;
  tierLabel: string;
  roomsSummary: string;
  price: number;
  roomKey: RoomKey;
}

export interface TransitRoute {
  id: string;
  timeShort: string;
  timeLabel: string;
  title: string;
  mode: string;
  note: string;
  nodeLabel: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface HotelLocationConfig {
  name: string;
  address: string;
  /**
   * Paste your Google Maps link here.
   * - Full browser URL with coordinates (e.g. https://www.google.com/maps/place/.../@27.69...,85.35...)
   *   will automatically power BOTH the embedded map and the "Open in Google Maps" button.
   * - Short share link (e.g. https://maps.app.goo.gl/...) will power the "Open in Google Maps" button;
   *   for the embedded map, also paste the "Embed a map" src URL in `googleMapsEmbedUrl` below.
   */
  googleMapsLink: string;
  /**
   * Optional: Paste the URL (or full <iframe ...> HTML) from Google Maps -> Share -> Embed a map.
   * Example: 'https://www.google.com/maps/embed?pb=...'
   */
  googleMapsEmbedUrl: string;
}

export const HOTEL_LOCATION: HotelLocationConfig = {
  name: 'Hotel Aerolink',
  address: 'Sinamangal Terminal Link 01, Kathmandu',
  googleMapsLink: 'https://maps.app.goo.gl/FVmk7K7wC2JGMayy9',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d883.148!2d85.3538896!3d27.6989941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19006f67f93b%3A0xc19699d69cd78150!2sHotel%20Aerolink!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp',
};

/**
 * Extracts a safe Google Maps iframe embed URL from either an embed URL/HTML snippet
 * or a full Google Maps URL containing coordinates. Returns null for empty values or
 * shortened links (maps.app.goo.gl) that browsers cannot embed directly.
 */
export function resolveGoogleMapsEmbedUrl(
  googleMapsLink: string,
  googleMapsEmbedUrl?: string
): string | null {
  const candidates = [googleMapsEmbedUrl, googleMapsLink]
    .map((val) => (val ?? '').trim())
    .filter(Boolean);

  for (const raw of candidates) {
    // Allow pasting the full <iframe src="..."></iframe> snippet from Google Maps "Embed a map"
    const iframeSrcMatch = raw.match(/src=["'](https:\/\/[^"']+)["']/i);
    const url = iframeSrcMatch ? iframeSrcMatch[1] : raw;

    if (
      url.startsWith('https://www.google.com/maps/embed') ||
      url.startsWith('https://maps.google.com/maps') && url.includes('output=embed') ||
      (url.startsWith('https://www.google.com/maps') && url.includes('output=embed'))
    ) {
      return url;
    }

    // Exact pin coordinates in Google Maps place URLs (!3dLAT!4dLNG)
    const pinMatch = url.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
    if (pinMatch) {
      return `https://www.google.com/maps?q=${pinMatch[1]},${pinMatch[2]}&z=17&output=embed`;
    }

    // Viewport center coordinates in standard Google Maps URLs (@LAT,LNG)
    const atMatch = url.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
    if (atMatch) {
      return `https://www.google.com/maps?q=${atMatch[1]},${atMatch[2]}&z=17&output=embed`;
    }

    // Coordinate query parameter (?q=LAT,LNG or ?ll=LAT,LNG)
    const queryCoordMatch = url.match(/[?&](?:q|ll)=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
    if (queryCoordMatch) {
      return `https://www.google.com/maps?q=${queryCoordMatch[1]},${queryCoordMatch[2]}&z=17&output=embed`;
    }
  }

  return null;
}

export function resolveGoogleMapsExternalUrl(
  googleMapsLink: string,
  googleMapsEmbedUrl?: string
): string | null {
  const link = googleMapsLink.trim();
  if (link.startsWith('https://') || link.startsWith('http://')) {
    return link;
  }

  const embed = resolveGoogleMapsEmbedUrl(googleMapsLink, googleMapsEmbedUrl);
  if (!embed) return null;

  const coordMatch = embed.match(/[?&]q=(-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?)/);
  if (coordMatch) {
    return `https://www.google.com/maps/search/?api=1&query=${coordMatch[1]}`;
  }

  return null;
}

export type GalleryCategory = 'all' | 'spaces' | 'rooms';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
}

export const ROOMS: Record<RoomKey, Room> = {
  basic: {
    key: 'basic',
    tag: 'Ground Floor · Non A/C',
    name: 'Basic Room',
    meta: 'Ground Floor (G-1, G-2) · Non A/C · 2–3 Guests',
    shortMeta: 'G-1 & G-2 · Non A/C',
    occupancyLabel: '2–3 Guests',
    price: 1500,
    floors: ['Ground Floor'],
    roomCount: 2,
    roomUnits: ['G-1: Master Double (Non A/C)', 'G-2: Master Double + Single (Non A/C)'],
    image: '/images/room-sanctuary.jpg',
    alt: 'Basic Room on the Ground Floor at Hotel Aerolink with warm lighting, comfortable bed, and work desk',
    categories: ['basic'],
    cardDescription:
      'Two ground-floor Non A/C rooms near the restaurant: G-1 (Master Double) and G-2 (Master Double + Single), with hot & cold bathroom and tea/coffee.',
    description:
      'Located on the Ground Floor right next to the restaurant with 2 Non A/C rooms—G-1 (Master Double) and G-2 (Master Double + Single Bed). All rooms include hot & cold en-suite bathroom, hot water, and coffee & black/green tea.',
    amenities: [
      'Rooms G-1 (Double) & G-2 (Double + Single)',
      'Non A/C · Ground Floor Access',
      'En-Suite Hot & Cold Bathroom',
      'Hot Water Supply',
      'Coffee & Black / Green Tea',
      'Steps from On-Site Restaurant',
    ],
  },
  standard: {
    key: 'standard',
    tag: '1st & 2nd Floor · A/C',
    name: 'Standard Room',
    meta: '1st & 2nd Floor (101–103, 201–203) · A/C · 2–3 Guests',
    shortMeta: '101–103 & 201–203 · A/C',
    occupancyLabel: '2–3 Guests',
    price: 2000,
    floors: ['1st Floor', '2nd Floor'],
    roomCount: 6,
    roomUnits: [
      '101 & 201: Master Double + Single Bed A/C',
      '102 & 202: Twin Bed A/C',
      '103 & 203: Master Double A/C',
    ],
    image: '/images/room-atelier.jpg',
    alt: 'Standard Room on the 1st and 2nd Floors at Hotel Aerolink with warm recessed lighting and writing desk',
    categories: ['standard'],
    cardDescription:
      'Six air-conditioned rooms across the 1st & 2nd floors (101–103, 201–203) with Master Double, Twin Bed, or Master Double + Single configurations.',
    description:
      'Spanning the 1st Floor (101, 102, 103) and 2nd Floor (201, 202, 203), all six Standard Rooms feature A/C, flexible bed layouts (Master Double, Twin Bed, or Master Double + Single), hot & cold bathroom, hot water, and coffee & black/green tea.',
    amenities: [
      'Air Conditioning (A/C)',
      '101 & 201: Master Double + Single',
      '102 & 202: Twin Bed A/C',
      '103 & 203: Master Double A/C',
      'En-Suite Hot & Cold Bathroom',
      'Hot Water & Coffee / Black & Green Tea',
    ],
  },
  deluxe: {
    key: 'deluxe',
    tag: '3rd & 4th Floor · A/C',
    name: 'Deluxe Room',
    meta: '3rd & 4th Floor (301–302, 401–402) · King Size · 2–3 Guests',
    shortMeta: '301–302 & 401–402 · King',
    occupancyLabel: '2–3 Guests',
    price: 2500,
    floors: ['3rd Floor', '4th Floor'],
    roomCount: 4,
    roomUnits: [
      '301 & 401: King Size Double + Single Bed A/C',
      '302: King Size Double',
      '402: King Size Double A/C',
    ],
    image: '/images/room-horizon.jpg',
    alt: 'Deluxe Room on the 3rd and 4th Floors at Hotel Aerolink featuring wide windows, lounge seating, and king bed',
    categories: ['deluxe'],
    cardDescription:
      'Four upper-floor King Size rooms across the 3rd & 4th floors (301, 302, 401, 402) with single-bed options, hairdryer, hot & cold bath, and tea/coffee.',
    description:
      'Our top-tier upper-floor rooms across the 3rd Floor (301, 302) and 4th Floor (401, 402). Featuring King Size Double beds—with an extra Single Bed in 301 and 401—plus A/C, hairdryer, en-suite hot & cold bathroom, hot water, and coffee & black/green tea.',
    amenities: [
      '301 & 401: King Size Double + Single A/C',
      '302 & 402: King Size Double',
      'Air Conditioning (A/C)',
      'Hairdryer Included',
      'En-Suite Hot & Cold Bathroom',
      'Hot Water & Coffee / Black & Green Tea',
    ],
  },
};

export const ROOM_LIST: Room[] = [ROOMS.basic, ROOMS.standard, ROOMS.deluxe];

export const FLOOR_DIRECTORY: FloorInfo[] = [
  {
    id: 'floor-4',
    floorLabel: '4th Floor',
    roomCount: 2,
    tierLabel: 'Deluxe Rooms · A/C',
    roomsSummary: '401 King Double + Single · 402 King Double',
    price: 2500,
    roomKey: 'deluxe',
  },
  {
    id: 'floor-3',
    floorLabel: '3rd Floor',
    roomCount: 2,
    tierLabel: 'Deluxe Rooms',
    roomsSummary: '301 King Double + Single A/C · 302 King Double',
    price: 2500,
    roomKey: 'deluxe',
  },
  {
    id: 'floor-2',
    floorLabel: '2nd Floor',
    roomCount: 3,
    tierLabel: 'Standard Rooms · A/C',
    roomsSummary: '201 Double + Single · 202 Twin · 203 Master Double',
    price: 2000,
    roomKey: 'standard',
  },
  {
    id: 'floor-1',
    floorLabel: '1st Floor',
    roomCount: 3,
    tierLabel: 'Standard Rooms · A/C',
    roomsSummary: '101 Double + Single · 102 Twin · 103 Master Double',
    price: 2000,
    roomKey: 'standard',
  },
  {
    id: 'floor-0',
    floorLabel: 'Ground Floor',
    roomCount: 2,
    tierLabel: 'Basic Rooms · Non A/C',
    roomsSummary: 'G-1 Master Double · G-2 Double + Single',
    price: 1500,
    roomKey: 'basic',
  },
];

export const HOTEL_GALLERY: GalleryPhoto[] = [
  {
    id: 'exterior',
    src: '/images/gallery-exterior.jpg',
    alt: 'Hotel Aero Link building facade with blue glass frontage and Café, Restaurant & Bar signage',
    title: 'Hotel Aerolink Facade',
    caption: 'Blue-glass exterior minutes from Tribhuvan International Airport',
    category: 'spaces',
  },
  {
    id: 'reception',
    src: '/images/gallery-reception.jpg',
    alt: 'Hotel Aerolink reception desk with indoor plants and warm hospitality welcome',
    title: '24-Hour Reception Desk',
    caption: 'Flight-aligned check-in and concierge assistance',
    category: 'spaces',
  },
  {
    id: 'restro-bar',
    src: '/images/restro-cafe-bar.jpg',
    alt: 'Hotel Aerolink Restro, Cafe and Bar with crystal chandelier, dining tables, and bar counter',
    title: 'Restro, Cafe & Bar',
    caption: 'All-day dining lounge, espresso counter, and evening bar',
    category: 'spaces',
  },
  {
    id: 'lounge-seating',
    src: '/images/gallery-lounge.jpg',
    alt: 'Guest lounge seating area inside Hotel Aerolink cafe and restaurant',
    title: 'Cafe Lounge Seating',
    caption: 'Plush seating and quiet tables for relaxed arrivals',
    category: 'spaces',
  },
  {
    id: 'corner-suite',
    src: '/images/hero-suite.jpg',
    alt: 'Corner executive suite with king bed, lounge coffee table, and Kathmandu skyline windows',
    title: 'Corner Executive Suite',
    caption: 'Panoramic Kathmandu views with private seating salon',
    category: 'rooms',
  },
  {
    id: 'twin-room',
    src: '/images/gallery-twin-room.jpg',
    alt: 'Twin bedroom at Hotel Aerolink with two single beds, crisp white linens, and teal runners',
    title: 'Twin Transit Room',
    caption: 'Dual single beds tailored for travel companions and trekkers',
    category: 'rooms',
  },
  {
    id: 'family-room',
    src: '/images/gallery-family-room.jpg',
    alt: 'Spacious family room with double and single beds, lounge sofa, and work desk',
    title: 'Family Suite',
    caption: 'Generous multi-bed layout with dedicated desk and lounge chair',
    category: 'rooms',
  },
  {
    id: 'bathroom',
    src: '/images/gallery-bathroom.jpg',
    alt: 'Modern bathroom with vessel sink, wood-slat ceiling, and Kathmandu city view',
    title: 'En-Suite Bath',
    caption: 'Warm timber ceiling, vessel basin, and daylight window',
    category: 'rooms',
  },
];

export const TRANSIT_ROUTES: TransitRoute[] = [
  {
    id: 'terminal-1',
    timeShort: '04m',
    timeLabel: '04 min walk',
    title: 'TIA International Terminal',
    mode: 'Private covered skybridge',
    note: 'Direct climate-controlled walkway · Tribhuvan Departures',
    nodeLabel: 'TIA INT’L',
  },
  {
    id: 'domestic-wing',
    timeShort: '06m',
    timeLabel: '06 min ride',
    title: 'Domestic Himalayan Wing',
    mode: 'Chauffeured EV transfer',
    note: 'Priority electric fleet for Lukla, Pokhara & morning mountain flights',
    nodeLabel: 'DOMESTIC WING',
  },
  {
    id: 'patan-durbar',
    timeShort: '16m',
    timeLabel: '16 min',
    title: 'Patan Durbar & Heritage Core',
    mode: 'Private house car',
    note: 'Direct corridor to Lalitpur’s carved wood & terracotta courtyards',
    nodeLabel: 'PATAN CORE',
  },
  {
    id: 'pashupati-corridor',
    timeShort: '05m',
    timeLabel: '05 min',
    title: 'Pashupati & Bagmati Sanctuary',
    mode: 'Quiet dawn shuttle',
    note: 'Early-morning heritage escort before city traffic stirs',
    nodeLabel: 'HERITAGE LINK',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“Stepping off a fourteen-hour flight into Kathmandu and straight into stone-walled silence felt surreal. No terminal clamor—just warm Ilam ginger tea and the deepest rest I’ve had in transit.”',
    author: 'Elena Lindqvist · Architectural Curator, Zurich',
  },
  {
    quote:
      '“Four minutes from Tribhuvan arrivals to a limestone rain shower and wild timur-roasted trout at our Restro, Cafe & Bar. Hotel Aerolink brings genuine Nepalese grace to modern aviation.”',
    author: 'Kenji Takahashi · Principal Partner, Tokyo',
  },
  {
    quote:
      '“Subtle Patan brass details, hand-loomed wool, and staff who track your Lukla morning departure without ever hovering. Quiet Nepalese hospitality at its finest.”',
    author: 'Claire Beaumont · Creative Director, Paris',
  },
];

export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) ? Math.max(1, diff) : 1;
}

export function formatCurrency(amount: number): string {
  return `NPR ${amount.toLocaleString('en-US')}`;
}

export type RoomKey = 'sanctuary' | 'horizon' | 'atelier';
export type RoomFilter = 'all' | 'room' | 'suite' | 'transit';

export interface Room {
  key: RoomKey;
  tag: string;
  name: string;
  meta: string;
  occupancyLabel: string;
  shortMeta: string;
  price: number;
  image: string;
  alt: string;
  categories: Exclude<RoomFilter, 'all'>[];
  cardDescription: string;
  description: string;
  amenities: string[];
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

export const ROOMS: Record<RoomKey, Room> = {
  sanctuary: {
    key: 'sanctuary',
    tag: 'Signature Room',
    name: 'Sanctuary King',
    meta: '42 m² · King Bed · 2 Guests',
    shortMeta: '42 m² · King Bed',
    occupancyLabel: '2 Guests',
    price: 280,
    image: '/images/room-sanctuary.jpg',
    alt: 'Sanctuary King bedroom with low oak platform bed and organic linen',
    categories: ['room', 'transit'],
    cardDescription:
      'Warm plaster walls, organic Belgian linen, blackout architectural drapery, and a limestone rain shower built for effortless post-flight restoration.',
    description:
      'A serene refuge engineered for rapid restoration between long-haul legs. Hand-troweled lime plaster, organic Belgian linen, blackout architectural drapery, and triple-glazed 38 dB acoustic glass ensure deep uninterrupted sleep.',
    amenities: [
      '38 dB Acoustic Glazing',
      'Circadian Warm Dimming',
      'Limestone Rain Shower',
      'Organic Belgian Linen',
      'Complimentary Thermal Spa',
      '24-Hour Flight Check-In',
    ],
  },
  horizon: {
    key: 'horizon',
    tag: 'Panoramic Suite',
    name: 'Horizon Suite',
    meta: '68 m² · Separate Lounge · Up to 3 Guests',
    shortMeta: '68 m² · Separate Lounge',
    occupancyLabel: 'Up to 3 Guests',
    price: 460,
    image: '/images/room-suite.jpg',
    alt: 'Horizon Suite living lounge with travertine coffee table and golden hour window',
    categories: ['suite'],
    cardDescription:
      'Floor-to-ceiling runway and skyline vistas framed in smoked oak, featuring a sculptural living salon, deep soaking tub, and private chauffeur transfer.',
    description:
      'Expansive corner panoramas overlooking the runway horizon and distant city lights. Includes a sculptural smoked-oak living salon, honed travertine dining table, deep soaking tub, and private chauffeur terminal pickup.',
    amenities: [
      'Panoramic Runway View',
      'Separate Living Salon',
      'Deep Soaking Tub',
      'Private EV Gate Transfer',
      'Complimentary Thermal Spa',
      'Curated Mini Pantry',
    ],
  },
  atelier: {
    key: 'atelier',
    tag: 'Corner Residence',
    name: 'Atelier Corner',
    meta: '84 m² · Dining Alcove · Up to 4 Guests',
    shortMeta: '84 m² · Dining Alcove',
    occupancyLabel: 'Up to 4 Guests',
    price: 620,
    image: '/images/hero-lobby.jpg',
    alt: 'Atelier Corner architectural residence with warm limestone finishes',
    categories: ['suite', 'transit'],
    cardDescription:
      'Dual-aspect light, private meeting or dining table in honed stone, complimentary thermal spa access, and guaranteed late departure up to 18:00.',
    description:
      'Our flagship transit residence crafted for executives, families, and unhurried stopovers. Dual-aspect daylight, a four-seat stone dining or meeting alcove, priority garment pressing, and guaranteed late departure until 18:00.',
    amenities: [
      'Dual-Aspect Corner Light',
      'Stone Dining & Work Alcove',
      'Guaranteed 18:00 Checkout',
      'Priority Garment Pressing',
      'Private Terminal Escort',
      'Two-Hour Spa Suite Access',
    ],
  },
};

export const ROOM_LIST: Room[] = [ROOMS.sanctuary, ROOMS.horizon, ROOMS.atelier];

export const TRANSIT_ROUTES: TransitRoute[] = [
  {
    id: 'terminal-1',
    timeShort: '04m',
    timeLabel: '04 min walk',
    title: 'International Terminal 1',
    mode: 'Private covered skybridge',
    note: 'Direct climate-controlled skybridge · Departures Level',
    nodeLabel: 'TERMINAL 1',
  },
  {
    id: 'terminals-2-3',
    timeShort: '07m',
    timeLabel: '07 min ride',
    title: 'Terminals 2 & 3',
    mode: 'Chauffeured EV transfer',
    note: 'On-demand electric house fleet every 6 minutes',
    nodeLabel: 'TERMINALS 2 & 3',
  },
  {
    id: 'financial-district',
    timeShort: '16m',
    timeLabel: '16 min',
    title: 'Financial District',
    mode: 'Airport Express Rail',
    note: 'High-speed downtown connection · Platform B',
    nodeLabel: 'CITY EXPRESS',
  },
  {
    id: 'private-aviation',
    timeShort: '05m',
    timeLabel: '05 min',
    title: 'Private Aviation Lounge',
    mode: 'Dedicated tarmac access',
    note: 'Discreet curbside arrival & customs escort',
    nodeLabel: 'PRIVATE FBO',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“Stepping off a fourteen-hour flight into total stone-walled silence felt surreal. No lobby clamor, just warm tea and the best night’s sleep I’ve had in transit.”',
    author: 'Elena Lindqvist · Architectural Curator, Zurich',
  },
  {
    quote:
      '“Four minutes from my arrival gate to a limestone rain shower and a quiet corner table at Aura. Hotel Aerolink redefines what an airport hotel can be.”',
    author: 'Kenji Takahashi · Principal Partner, Tokyo',
  },
  {
    quote:
      '“Every proportion feels deliberate—no visual noise, effortless acoustic calm, and staff who track your departure gate without ever hovering.”',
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
  return `$${amount.toLocaleString('en-US')}`;
}

import { promises as fs } from 'fs';
import path from 'path';
import { ROOMS, RoomKey } from '@/data/hotel';

export type RoomOccupancyStatus = 'available' | 'occupied';
export type ReservationStatus = 'pending' | 'confirmed' | 'checked_in' | 'cancelled';
export type PaymentMethod = 'pay_at_hotel' | 'online_gateway';
export type PaymentStatus = 'unpaid' | 'pending_gateway' | 'paid' | 'failed';

export interface RoomUnit {
  unitCode: string;
  floorLabel: string;
  roomKey: RoomKey;
  bedType: string;
  hasAC: boolean;
  price: number;
  status: RoomOccupancyStatus;
}

export interface ReservationRecord {
  referenceCode: string;
  roomKey: RoomKey;
  roomName: string;
  preferredUnit: string | null;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  flightNumber: string | null;
  total: number;
  status: ReservationStatus;
  paymentMethod?: PaymentMethod;
  paymentStatus?: PaymentStatus;
  paymentReference?: string | null;
  createdAt: string;
}

interface HotelStoreState {
  rooms: RoomUnit[];
  reservations: ReservationRecord[];
}

const PRIMARY_DATA_DIR = path.join(process.cwd(), 'data');
const FALLBACK_DATA_DIR = path.join('/tmp', 'hotel-aerolink-data');
const STORE_FILENAME = 'hotel-state.json';

let memoryFallbackState: HotelStoreState | null = null;

export const DEFAULT_ROOM_UNITS: RoomUnit[] = [
  {
    unitCode: '401',
    floorLabel: '4th Floor',
    roomKey: 'deluxe',
    bedType: 'King Size Double + Single Bed',
    hasAC: true,
    price: ROOMS.deluxe.price,
    status: 'available',
  },
  {
    unitCode: '402',
    floorLabel: '4th Floor',
    roomKey: 'deluxe',
    bedType: 'King Size Double',
    hasAC: true,
    price: ROOMS.deluxe.price,
    status: 'available',
  },
  {
    unitCode: '301',
    floorLabel: '3rd Floor',
    roomKey: 'deluxe',
    bedType: 'King Size Double + Single Bed',
    hasAC: true,
    price: ROOMS.deluxe.price,
    status: 'available',
  },
  {
    unitCode: '302',
    floorLabel: '3rd Floor',
    roomKey: 'deluxe',
    bedType: 'King Size Double',
    hasAC: false,
    price: ROOMS.deluxe.price,
    status: 'available',
  },
  {
    unitCode: '201',
    floorLabel: '2nd Floor',
    roomKey: 'standard',
    bedType: 'Master Double + Single Bed',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: '202',
    floorLabel: '2nd Floor',
    roomKey: 'standard',
    bedType: 'Twin Bed',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: '203',
    floorLabel: '2nd Floor',
    roomKey: 'standard',
    bedType: 'Master Double',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: '101',
    floorLabel: '1st Floor',
    roomKey: 'standard',
    bedType: 'Master Double + Single Bed',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: '102',
    floorLabel: '1st Floor',
    roomKey: 'standard',
    bedType: 'Twin Bed',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: '103',
    floorLabel: '1st Floor',
    roomKey: 'standard',
    bedType: 'Master Double',
    hasAC: true,
    price: ROOMS.standard.price,
    status: 'available',
  },
  {
    unitCode: 'G-1',
    floorLabel: 'Ground Floor',
    roomKey: 'basic',
    bedType: 'Master Double',
    hasAC: false,
    price: ROOMS.basic.price,
    status: 'available',
  },
  {
    unitCode: 'G-2',
    floorLabel: 'Ground Floor',
    roomKey: 'basic',
    bedType: 'Master Double + Single Bed',
    hasAC: false,
    price: ROOMS.basic.price,
    status: 'available',
  },
];

async function readStore(): Promise<HotelStoreState> {
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      const raw = await fs.readFile(path.join(dir, STORE_FILENAME), 'utf-8');
      const parsed = JSON.parse(raw) as Partial<HotelStoreState>;
      const rooms =
        Array.isArray(parsed.rooms) && parsed.rooms.length === DEFAULT_ROOM_UNITS.length
          ? parsed.rooms
          : DEFAULT_ROOM_UNITS;
      const reservations = Array.isArray(parsed.reservations) ? parsed.reservations : [];
      const state = { rooms, reservations };
      memoryFallbackState = state;
      return state;
    } catch {
      // Try next location
    }
  }

  if (memoryFallbackState) {
    return memoryFallbackState;
  }

  const initial: HotelStoreState = {
    rooms: DEFAULT_ROOM_UNITS.map((r) => ({ ...r })),
    reservations: [],
  };
  await writeStore(initial);
  return initial;
}

async function writeStore(state: HotelStoreState): Promise<void> {
  memoryFallbackState = state;
  for (const dir of [PRIMARY_DATA_DIR, FALLBACK_DATA_DIR]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, STORE_FILENAME), JSON.stringify(state, null, 2), 'utf-8');
      return;
    } catch {
      // Try fallback directory if primary is read-only
    }
  }
}

export async function getRoomsState(): Promise<RoomUnit[]> {
  const store = await readStore();
  return store.rooms;
}

export async function updateRoomStatus(
  unitCode: string,
  status: RoomOccupancyStatus
): Promise<RoomUnit | null> {
  const store = await readStore();
  const target = store.rooms.find((r) => r.unitCode.toLowerCase() === unitCode.toLowerCase());
  if (!target) return null;

  target.status = status;
  await writeStore(store);
  return target;
}

export async function getReservations(): Promise<ReservationRecord[]> {
  const store = await readStore();
  return store.reservations;
}

export async function addReservation(record: ReservationRecord): Promise<ReservationRecord> {
  const store = await readStore();
  store.reservations.unshift(record);
  await writeStore(store);
  return record;
}

export async function getReservationByReference(
  referenceCode: string
): Promise<ReservationRecord | null> {
  const store = await readStore();
  return (
    store.reservations.find(
      (r) => r.referenceCode.toLowerCase() === referenceCode.toLowerCase()
    ) ?? null
  );
}

export async function updateReservation(
  referenceCode: string,
  updates: {
    status?: ReservationStatus;
    paymentMethod?: PaymentMethod;
    paymentStatus?: PaymentStatus;
    paymentReference?: string | null;
  }
): Promise<ReservationRecord | null> {
  const store = await readStore();
  const target = store.reservations.find(
    (r) => r.referenceCode.toLowerCase() === referenceCode.toLowerCase()
  );
  if (!target) return null;

  if (updates.status !== undefined) target.status = updates.status;
  if (updates.paymentMethod !== undefined) target.paymentMethod = updates.paymentMethod;
  if (updates.paymentStatus !== undefined) target.paymentStatus = updates.paymentStatus;
  if (updates.paymentReference !== undefined) target.paymentReference = updates.paymentReference;

  await writeStore(store);
  return target;
}

export async function updateReservationStatus(
  referenceCode: string,
  status: ReservationStatus
): Promise<ReservationRecord | null> {
  return updateReservation(referenceCode, { status });
}

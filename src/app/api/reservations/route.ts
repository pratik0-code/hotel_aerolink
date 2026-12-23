import { NextResponse } from 'next/server';
import { ROOMS, RoomKey, calculateNights } from '@/data/hotel';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  PaymentMethod,
  ReservationRecord,
  addReservation,
  getReservations,
  getRoomsState,
} from '@/lib/hotelStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface ReservationPayload {
  checkIn?: string;
  checkOut?: string;
  roomKey?: string;
  preferredUnit?: string;
  guests?: string | number;
  guestName?: string;
  guestEmail?: string;
  flightNumber?: string;
  paymentMethod?: PaymentMethod;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const reservations = await getReservations();
    return NextResponse.json({ reservations }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Unable to load reservations.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReservationPayload;
    const guestName = body.guestName?.trim() ?? '';
    const guestEmail = body.guestEmail?.trim() ?? '';
    const checkIn = body.checkIn ?? '';
    const checkOut = body.checkOut ?? '';
    const roomKey = body.roomKey as RoomKey | undefined;
    const preferredUnit = body.preferredUnit?.trim() || null;

    if (!guestName || !guestEmail || !checkIn || !checkOut || !roomKey || !(roomKey in ROOMS)) {
      return NextResponse.json(
        { error: 'Please complete all required reservation fields.' },
        { status: 400 }
      );
    }

    if (checkOut <= checkIn) {
      return NextResponse.json(
        { error: 'Check-out date must be after check-in date.' },
        { status: 400 }
      );
    }

    if (preferredUnit) {
      const rooms = await getRoomsState();
      const matched = rooms.find(
        (r) => r.unitCode.toLowerCase() === preferredUnit.toLowerCase() && r.roomKey === roomKey
      );
      if (!matched) {
        return NextResponse.json(
          { error: 'Selected room unit does not match the chosen room type.' },
          { status: 400 }
        );
      }
      if (matched.status === 'occupied') {
        return NextResponse.json(
          { error: `Room ${matched.unitCode} is currently occupied. Please choose another room.` },
          { status: 409 }
        );
      }
    }

    const room = ROOMS[roomKey];
    const nights = calculateNights(checkIn, checkOut);
    const total = room.price * nights;
    const referenceCode = `AER-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const paymentMethod: PaymentMethod =
      body.paymentMethod === 'online_gateway' ? 'online_gateway' : 'pay_at_hotel';

    const record: ReservationRecord = {
      referenceCode,
      roomKey,
      roomName: room.name,
      preferredUnit,
      checkIn,
      checkOut,
      nights,
      guests: Number(body.guests) || 2,
      guestName,
      guestEmail,
      flightNumber: body.flightNumber?.trim() || null,
      total,
      status: 'pending',
      paymentMethod,
      paymentStatus: paymentMethod === 'online_gateway' ? 'pending_gateway' : 'unpaid',
      paymentReference: null,
      createdAt: new Date().toISOString(),
    };

    await addReservation(record);

    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    console.error('Reservation POST error:', err);
    const detail = err instanceof Error ? err.message : '';
    return NextResponse.json(
      {
        error: detail
          ? `Unable to process reservation request: ${detail}`
          : 'Unable to process reservation request.',
      },
      { status: 400 }
    );
  }
}

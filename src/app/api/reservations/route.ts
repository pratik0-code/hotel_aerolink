import { NextResponse } from 'next/server';
import { ROOMS, RoomKey, calculateNights } from '@/data/hotel';

export const runtime = 'nodejs';

interface ReservationPayload {
  checkIn?: string;
  checkOut?: string;
  roomKey?: string;
  guests?: string | number;
  guestName?: string;
  guestEmail?: string;
  flightNumber?: string;
}

/**
 * Node.js API endpoint for reservation requests.
 * Ready to be connected to a database (e.g. PostgreSQL/Prisma) and mailer later.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReservationPayload;
    const guestName = body.guestName?.trim() ?? '';
    const guestEmail = body.guestEmail?.trim() ?? '';
    const checkIn = body.checkIn ?? '';
    const checkOut = body.checkOut ?? '';
    const roomKey = body.roomKey as RoomKey | undefined;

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

    const room = ROOMS[roomKey];
    const nights = calculateNights(checkIn, checkOut);
    const total = room.price * nights;
    const referenceCode = `AER-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    return NextResponse.json(
      {
        status: 'confirmed_request',
        referenceCode,
        roomName: room.name,
        checkIn,
        checkOut,
        nights,
        guests: Number(body.guests) || 2,
        guestName,
        guestEmail,
        flightNumber: body.flightNumber?.trim() || null,
        total,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process reservation request.' },
      { status: 400 }
    );
  }
}

import { NextResponse } from 'next/server';
import {
  PaymentMethod,
  getReservationByReference,
  updateReservation,
} from '@/lib/hotelStore';
import { initiatePaymentSession } from '@/lib/paymentGateway';

export const runtime = 'nodejs';

interface InitiatePaymentPayload {
  referenceCode?: string;
  paymentMethod?: PaymentMethod;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InitiatePaymentPayload;
    const referenceCode = body.referenceCode?.trim() ?? '';
    const paymentMethod: PaymentMethod =
      body.paymentMethod === 'online_gateway' ? 'online_gateway' : 'pay_at_hotel';

    if (!referenceCode) {
      return NextResponse.json({ error: 'Reservation reference code is required.' }, { status: 400 });
    }

    const reservation = await getReservationByReference(referenceCode);
    if (!reservation) {
      return NextResponse.json({ error: 'Reservation not found.' }, { status: 404 });
    }

    const session = await initiatePaymentSession({
      referenceCode: reservation.referenceCode,
      amount: reservation.total,
      currency: 'NPR',
      customerName: reservation.guestName,
      customerEmail: reservation.guestEmail,
      paymentMethod,
    });

    const updated = await updateReservation(reservation.referenceCode, {
      paymentMethod: session.paymentMethod,
      paymentStatus: session.paymentStatus,
      paymentReference: session.paymentReference,
    });

    return NextResponse.json(
      {
        reservation: updated,
        payment: session,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Unable to initiate payment.' }, { status: 400 });
  }
}

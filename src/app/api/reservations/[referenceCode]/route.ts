import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { PaymentStatus, ReservationStatus, updateReservation } from '@/lib/hotelStore';

export const runtime = 'nodejs';

interface UpdateReservationPayload {
  status?: ReservationStatus;
  paymentStatus?: PaymentStatus;
}

const VALID_STATUSES: ReservationStatus[] = ['pending', 'confirmed', 'checked_in', 'cancelled'];
const VALID_PAYMENT_STATUSES: PaymentStatus[] = ['unpaid', 'pending_gateway', 'paid', 'failed'];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ referenceCode: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { referenceCode } = await context.params;
    const body = (await request.json()) as UpdateReservationPayload;

    if (body.status && !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: 'Invalid reservation status.' }, { status: 400 });
    }
    if (body.paymentStatus && !VALID_PAYMENT_STATUSES.includes(body.paymentStatus)) {
      return NextResponse.json({ error: 'Invalid payment status.' }, { status: 400 });
    }
    if (!body.status && !body.paymentStatus) {
      return NextResponse.json({ error: 'No valid update fields provided.' }, { status: 400 });
    }

    const updated = await updateReservation(decodeURIComponent(referenceCode), {
      status: body.status,
      paymentStatus: body.paymentStatus,
    });
    if (!updated) {
      return NextResponse.json({ error: 'Reservation not found.' }, { status: 404 });
    }

    return NextResponse.json({ reservation: updated }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Unable to update reservation.' }, { status: 400 });
  }
}

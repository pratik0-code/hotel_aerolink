import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { RoomOccupancyStatus, updateRoomStatus } from '@/lib/hotelStore';

export const runtime = 'nodejs';

interface UpdateRoomPayload {
  status?: RoomOccupancyStatus;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ unitCode: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { unitCode } = await context.params;
    const body = (await request.json()) as UpdateRoomPayload;

    if (body.status !== 'available' && body.status !== 'occupied') {
      return NextResponse.json(
        { error: 'Status must be either "available" or "occupied".' },
        { status: 400 }
      );
    }

    const updated = await updateRoomStatus(decodeURIComponent(unitCode), body.status);
    if (!updated) {
      return NextResponse.json({ error: 'Room unit not found.' }, { status: 404 });
    }

    return NextResponse.json({ room: updated }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Unable to update room status.' }, { status: 400 });
  }
}

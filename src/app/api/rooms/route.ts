import { NextResponse } from 'next/server';
import { getRoomsState, getStorageBackendStatus } from '@/lib/hotelStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const rooms = await getRoomsState();
    return NextResponse.json({ rooms, storage: getStorageBackendStatus() }, { status: 200 });
  } catch (err) {
    console.error('GET /api/rooms error:', err);
    return NextResponse.json({ error: 'Unable to load room availability.' }, { status: 500 });
  }
}
